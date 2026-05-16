import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("user opens SauceDemo website", () => {
  cy.visit("https://www.saucedemo.com/");
});

When("user logs in with username {string} and password {string}", (username, password) => {
  cy.get("#user-name").type(username);
  cy.get("#password").type(password);
  cy.get("#login-button").click();
});

Then("user should login successfully", () => {
  cy.url().should("include", "/inventory.html");
});