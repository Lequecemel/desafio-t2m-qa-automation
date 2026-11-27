
import { bookerBaseUrl, bookingPayload, getBookerToken } from '../../support/api';

describe('Restful Booker | discovery and filters', () => {
  it('responds to the health endpoint', () => {
    cy.request(`${bookerBaseUrl()}/ping`).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.eq('Created');
    });
  });

  it('returns booking ids, supports name filters and cleans up the created booking', () => {
    const payload = bookingPayload();

    getBookerToken().then((token) => {
      cy.request({
        method: 'POST',
        url: `${bookerBaseUrl()}/booking`,
        body: payload,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        }
      }).then((createResponse) => {
        expect(createResponse.status).to.eq(200);

        const id = createResponse.body.bookingid;
        expect(id).to.be.a('number');

        cy.request(
          `${bookerBaseUrl()}/booking?firstname=${encodeURIComponent(payload.firstname)}&lastname=${encodeURIComponent(payload.lastname)}`
        ).then((filterResponse) => {
          expect(filterResponse.status).to.eq(200);
          expect(filterResponse.body).to.be.an('array');
          expect(
            filterResponse.body.some(
              (item: { bookingid: number }) => item.bookingid === id
            )
          ).to.eq(true);
        });

        cy.request({
          method: 'DELETE',
          url: `${bookerBaseUrl()}/booking/${id}`,
          headers: {
            Cookie: `token=${token}`
          }
        }).then((deleteResponse) => {
          expect(deleteResponse.status).to.eq(201);

          cy.request({
            method: 'GET',
            url: `${bookerBaseUrl()}/booking/${id}`,
            failOnStatusCode: false
          }).then((getResponse) => {
            expect(getResponse.status).to.eq(404);
          });
        });
      });
    });
  });
});
