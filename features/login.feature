Feature: Login functionality

  Scenario: Successful login with valid username and password
    Given I am on the login page
    When I enter username "standard_user" and password "secret_sauce"
    And I click the login button
    Then I should be logged in successfully

  Scenario: Locked out user
    Given I am on the login page
    When I enter username "locked_out_user" and password "secret_sauce"
    And I click the login button
    Then I should see an error message "Epic sadface: Sorry, this user has been locked out."

  Scenario: Invalid credentials
    Given I am on the login page
    When I enter username "invalid_user" and password "invalid_pass"
    And I click the login button
    Then I should see an error message "Epic sadface: Username and password do not match any user in this service"

  Scenario: Empty username
    Given I am on the login page
    When I enter username "" and password "secret_sauce"
    And I click the login button
    Then I should see an error message "Epic sadface: Username is required"

  Scenario: Empty password
    Given I am on the login page
    When I enter username "standard_user" and password ""
    And I click the login button
    Then I should see an error message "Epic sadface: Password is required"
