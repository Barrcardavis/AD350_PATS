## White-Box Testing Report
### Objective
The objective of white-box testing was to evaluate the internal logic of the PATS-Client application through automated testing. Testing focused on code paths, decision branches, and iteration logic within the Kits module.

### Test Development Process
The original Kits module contained search, filter, and sort logic embedded directly within the KitsList.jsx component. While functional, this structure made automated testing difficult because the business logic was tightly coupled to the user interface.

To improve testability, the logic was refactored into a separate utility module.

#### Original Location
src/Modules/kits/KitsList.jsx

#### New Utility Module
src/Modules/kits/kitUtils.js

The following functions were extracted:

filterKits()
searchKits()
sortKits()

Separating these functions from the React component improved maintainability and allowed automated tests to exercise the application logic independently of the user interface.

### Testing Framework

The Vitest testing framework was installed and configured for automated testing.

### Installed Packages
vitest
@vitest/coverage-v8
Automated Test File
src/Modules/kits/kitUtils.test.js
White-Box Test Coverage

The testing effort focused on:

#### Statement Testing

Statements within the filter, search, and sort functions were executed and validated through automated test cases.

#### Branch Testing

Conditional paths were exercised, including:

Filter set to "all"
Filter set to a specific clean state
Search match conditions
Sort-by selection logic
#### Loop Testing

Iteration logic was tested through array processing operations:

filter()
sort()

Test data included multiple records to ensure collection processing behaved correctly.

### Automated Test Cases

<img width="847" height="204" alt="image" src="https://github.com/user-attachments/assets/6650cd81-331b-46be-b473-0c8bec0a802e" />

### Test Results

All automated tests executed successfully.

Tests: 4 passed
Test Files: 1 passed

### Coverage Report

<img width="845" height="206" alt="image" src="https://github.com/user-attachments/assets/dd0a0590-3403-4247-b1d8-6d0bf8300877" />

### Analysis

The automated tests successfully validated the primary search, filter, and sorting logic used within the Kits module. Function coverage reached 100 percent because every function in the utility module was executed during testing. Statement and branch coverage values indicate that the primary execution paths were exercised while leaving opportunities for additional future test cases.

### Conclusion

White-box testing successfully demonstrated automated validation of the application's internal logic. Refactoring the business logic into reusable utility functions improved code maintainability and enabled effective automated testing. All automated test cases passed successfully, and coverage reporting confirmed execution of the core functionality.
