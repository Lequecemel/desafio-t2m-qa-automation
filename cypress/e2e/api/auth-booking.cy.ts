import { bookerBaseUrl, bookingPayload, getBookerToken } from '../../support/api';

describe('Restful Booker | authentication and booking lifecycle', () => {
  let createdBookingId: number | undefined;
  let token: string;

  before(() => {
    getBookerToken().then((value) => { token = value; });
  });

  afterEach(() => {
    // Best-effort cleanup: tests use a unique booking; public shared data may be reset externally.
    if (createdBookingId && token) {
      const cleanupId = createdBookingId;
      cy.request({
        method: 'DELETE',
        url: `${bookerBaseUrl()}/booking/${cleanupId}`,
        headers: { Cookie: `token=${token}`, Accept: 'application/json' },
        failOnStatusCode: false
      });
      createdBookingId = undefined;
    }
  });

  it('creates, retrieves, updates, partially updates, and deletes a booking', () => {
    const initial = bookingPayload();
    cy.request({
      method: 'POST',
      url: `${bookerBaseUrl()}/booking`,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: initial,
      failOnStatusCode: false
    }).then((createResponse) => {
      expect(createResponse.status).to.eq(200);
      expect(createResponse.body).to.have.property('bookingid').and.be.a('number');
      expect(createResponse.body.booking).to.deep.include(initial);
      createdBookingId = createResponse.body.bookingid;

      cy.request(`${bookerBaseUrl()}/booking/${createdBookingId}`).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body).to.deep.include(initial);
      });

      const updated = bookingPayload({ firstname: 'UpdatedQA', lastname: 'FullUpdate', totalprice: 300 });
      cy.request({
        method: 'PUT',
        url: `${bookerBaseUrl()}/booking/${createdBookingId}`,
        headers: { Cookie: `token=${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: updated,
        failOnStatusCode: false
      }).then((putResponse) => {
        expect(putResponse.status).to.eq(200);
        expect(putResponse.body).to.deep.include(updated);
      });

      cy.request({
        method: 'PATCH',
        url: `${bookerBaseUrl()}/booking/${createdBookingId}`,
        headers: { Cookie: `token=${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: { firstname: 'PatchQA', depositpaid: false },
        failOnStatusCode: false
      }).then((patchResponse) => {
        expect(patchResponse.status).to.eq(200);
        expect(patchResponse.body.firstname).to.eq('PatchQA');
        expect(patchResponse.body.depositpaid).to.eq(false);
        expect(patchResponse.body.lastname).to.eq('FullUpdate');
      });

      const idToDelete = createdBookingId;
      cy.request({
        method: 'DELETE',
        url: `${bookerBaseUrl()}/booking/${idToDelete}`,
        headers: { Cookie: `token=${token}` },
        failOnStatusCode: false
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(201);
        createdBookingId = undefined;
        cy.request({
          url: `${bookerBaseUrl()}/booking/${idToDelete}`,
          failOnStatusCode: false
        }).then((afterDeleteResponse) => {
          expect(afterDeleteResponse.status).to.eq(404);
        });
      });
    });
  });

  it('rejects invalid credentials', () => {
    cy.request({
      method: 'POST',
      url: `${bookerBaseUrl()}/auth`,
      body: { username: 'invalid-user', password: 'incorrect' },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('reason', 'Bad credentials');
      expect(response.body).not.to.have.property('token');
    });
  });

  it('rejects a booking create request missing required fields', () => {
    cy.request({
      method: 'POST',
      url: `${bookerBaseUrl()}/booking`,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: { firstname: 'Incomplete', lastname: 'Payload' },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(500);
    });
  });

  it('rejects an update without authentication', () => {
    cy.request({
      method: 'PUT',
      url: `${bookerBaseUrl()}/booking/1`,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: bookingPayload(),
      failOnStatusCode: false
    }).then((response) => {
      expect([401, 403]).to.include(response.status);
    });
  });
});