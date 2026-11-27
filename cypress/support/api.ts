
export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export const bookingPayload = (overrides: Partial<BookingPayload> = {}): BookingPayload => {
  const suffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  return {
    firstname: 'QA',
    lastname: `Senior-${suffix}`,
    totalprice: 225,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides
  };
};

export const bookerBaseUrl = (): string =>
  Cypress.expose('BOOKER_BASE_URL') || 'https://restful-booker.herokuapp.com';

export const getBookerToken = (): Cypress.Chainable<string> => {
  return cy.env(['BOOKER_USERNAME', 'BOOKER_PASSWORD']).then(
    ({ BOOKER_USERNAME, BOOKER_PASSWORD }) => {
      return cy.request({
        method: 'POST',
        url: `${bookerBaseUrl()}/auth`,
        body: {
          username: BOOKER_USERNAME,
          password: BOOKER_PASSWORD
        },
        failOnStatusCode: false,
        log: false
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('token').and.be.a('string').and.not.be.empty;
        return response.body.token as string;
      });
    }
  );
};
