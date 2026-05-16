Feature: Login Functionality

Scenario: login
  Given user opens SauceDemo website
  When user logs in with username "standard_user" and password "secret_sauce"
  Then user should login successfully