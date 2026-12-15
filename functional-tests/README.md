# Functional tests

This directory contains code to run functional tests using Selenium.

Note: these tests are not currently in use and would require a substantial update to be usable again. Both the test expectations and the dependencies are outdated. As for dependencies, this directory contains [archived requirements](./archive-requirements) that were built for Python 3.9.

Original usage instructions are included below.

## Usage instructions

To run functional tests, make sure you have Selenium and Seleniumbase installed (from requirements in this folder). Also, create a `selenium.ini` file in this folder, which should have the following setup:
```
[credentials]
    username = {your_username}
    password = {your_password}

[corpus]
    name = {name_of_corpus_your_user_can_access}
    field = {multiple_choice_filter_field_name}
    first_option = {first_option_of_that_field}
    query = {query_term}
```

Note that some tests may be skipped based on the test corpus: e.g., if there are no word models, the corresponding tests will be skipped.

To run tests, navigate to this folder and run `pytest --rs`. `--rs` stands for "reuse session" so after the view that tests logging in, the browser stays logged in. Other potential arguments:
```
--headless
--firefox
--safari
--edge
```
