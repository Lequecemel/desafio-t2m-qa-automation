import { bookerBaseUrl, bookingPayload, getBookerToken } from '../../support/api';

describe('Restful Booker | discovery and filters', () => {
  it('responds to the health endpoint', () => {
    cy.request(`${bookerBaseUrl()}/ping`).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.eq('Created');
    });
  });

  it('returns booking ids and supports name filters', () => {
    const payload = bookingPayload();
    let id: number;
    cy.request({
      method: 'POST',
      url: `${bookerBaseUrl()}/booking`,
      body: payload,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
    }).then((response) => {
      id = response.body.bookingid;
      expect(response.status).to.eq(200);
      cy.request(`${bookerBaseUrl()}/booking?firstname=${encodeURIComponent(payload.firstname)}&lastname=${encodeURIComponent(payload.lastname)}`)
        .then((filterResponse) => {
          expect(filterResponse.status).to.eq(200);
          expect(filterResponse.body).to.be.an('array');
          expect(filterResponse.body.some((item: { bookingid: number }) => item.bookingid === id)).to.eq(true);
        });
      getBookerToken().then((token) => {
        cy.request({ method: 'DELETE', url: `${bookerBaseUrl()}/booking/${id}`, headers: { Cookie: `token=${token}` }, failOnStatusCode: false })
          .then((deleteResponse) => expect([201, 403]).to.include(deleteResponse.status));
      });
    });
  });
});