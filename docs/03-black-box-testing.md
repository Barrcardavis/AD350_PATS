Black-Box Testing Report
Objective
The objective of black-box testing was to evaluate the functionality of the PATS-Client Kits Module from the user's perspective without examining the internal source code. Testing focused on validating user inputs, system responses, and application behavior.

Black-Box Testing Techniques Used
1. Boundary Value Analysis (BVA)
Boundary Value Analysis was used to test behavior at the limits of valid and invalid input ranges. Testing focused on Kit ID values and search functionality.

2. State Transition Testing
State Transition Testing was used to verify behavior as kit records move between different clean states within the application.

<img width="745" height="288" alt="image" src="https://github.com/user-attachments/assets/57850dd5-5bf9-43d3-87d2-2dc6c3f38e0f" />


State Transition Testing
States
Pre Clean → Post Clean
State Rules
Kits begin in the Pre Clean state.
A cleaned kit transitions to the Post Clean state.
Search and filter features should correctly display kits in either state.
Invalid transitions should not occur.

Black-Box Test Cases

<img width="846" height="290" alt="image" src="https://github.com/user-attachments/assets/757b88c6-1bdf-4fa2-85bb-ed1d2b2da46a" />

Results Summary

<img width="844" height="81" alt="image" src="https://github.com/user-attachments/assets/ceb7c3c1-155a-4004-b509-c9b02d011e89" />

Analysis

Boundary Value Analysis confirmed that the search functionality correctly handled valid and invalid Kit ID values. State Transition Testing verified that kit records were displayed correctly based on their clean-state status and that transitions between states were reflected accurately throughout the application.

Conclusion

Black-box testing demonstrated that the Kits Module behaved correctly from the user's perspective. Search, filtering, and state-based functionality operated as expected, and all planned test cases passed successfully.
