Feature: logout Functionality

Scenario: logout 
Given user opens SauceDemo website
When user logs in with username "standard_user" and password "secret_sauce"
And user click on burger button and logout button
Then user should logout successfully