import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("user opens SauceDemo website", () => {
  cy.visit("https://www.saucedemo.com/");
});

When("user logs in with username {string} and password {string}", (username, password) => {
  cy.get("#user-name").type(username);
  cy.get("#password").type(password);
  cy.get("#login-button").click();
});

When("user add product to cart",()=>{
    cy.get("#add-to-cart-sauce-labs-bike-light").click()
})
When("user click on cart shopping and click on Checkout button",()=>{
    cy.get(".shopping_cart_link").click()
    cy.get("#checkout").click()
})
When("user fill form to contanio Checkout",()=>{
    cy.get("#first-name").type("r")
    cy.get("#last-name").type("s")
    cy.get("#postal-code").type("123")
    cy.get("#continue").click()
    cy.url().should("contain","/checkout-step-two.html")
    cy.get("#finish").click()
})
Then("user Checkout successfully",()=>{
    cy.url().should("contain","/checkout-complete.html")
})