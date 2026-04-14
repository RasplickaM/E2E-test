Feature: Login and logout

  Scenario: Login and logout successfully
    Given I am on the login page
    When I login with valid user
    Then I should be logged in
    When I logout
    Then I should be redirected to the login page
