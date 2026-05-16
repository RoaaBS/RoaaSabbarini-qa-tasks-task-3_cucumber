import { Given,Then,When } from "@badeball/cypress-cucumber-preprocessor";
Given("user opens SauceDemo website",()=>{
    cy.visit("https://www.saucedemo.com/");
})
When("user logs in with username {string} and password {string}",(username,password)=>{
    cy.get("#user-name").type(username);
    cy.get("#password").type(password);
    cy.get("#login-button").click();
})
When("user click on burger button and logout button",()=>{
    cy.get("#react-burger-menu-btn").click();
    cy.get("#logout_sidebar_link").click();
})
Then("user should logout successfully",()=>{
    cy.url().should("include", "/");
})