Feature: Checkout functionality

Scenario: Checkout product
  Given user opens SauceDemo website
  When user logs in with username "standard_user" and password "secret_sauce"
  And user add product to cart
  And user click on cart shopping and click on Checkout button
  And user fill form to contanio Checkout 
  Then user Checkout successfully
  