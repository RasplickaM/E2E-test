Feature: Order placement

  Scenario: Complete order from login to finish
    Given I am on the login page
    When I login with valid user
    Then I should be on the inventory page
    When I add a product to cart
    And I go to cart
    Then I should see the product in cart
    When I proceed to checkout
    And I fill required information with first name "John", last name "Doe", postal code "12345"
    And I finish the order
    Then I should see the message "Thank you for your order!"
