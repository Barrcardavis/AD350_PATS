Defect Management Report
Defect Report 1

<img width="846" height="370" alt="image" src="https://github.com/user-attachments/assets/6ce40c2d-c8b2-4281-865e-5ef5d4709e3b" />

Description

The application allows a user to enter a Cleaned At date that occurs before the Delivered At date.

Steps to Reproduce
Open Add Kit.
Enter a valid Kit Revision.
Enter Delivered At = 12/07/2026.
Enter Cleaned At = 12/01/2026.
Submit the record.
Expected Result

The application should reject the entry and display a validation error because a kit cannot be cleaned before it is delivered.

Actual Result

The record was accepted and saved successfully.

Impact

Invalid lifecycle and traceability data can be stored in the database, reducing data integrity and reliability.

Defect Report 2

<img width="846" height="365" alt="image" src="https://github.com/user-attachments/assets/847b1b14-96b7-4e49-8f32-dddde88e4e7d" />

Description

The application accepts a Kit Revision value containing only whitespace characters.

Steps to Reproduce
Open Add Kit.
Enter only spaces in the Kit Revision field.
Enter a valid Delivered At date.
Submit the record.
Expected Result

The application should reject the input because a revision containing only whitespace is not a valid identifier.

Actual Result

The record was accepted and saved successfully.

Impact

Invalid or unusable kit revision identifiers may be stored in the database, creating confusion and reducing data quality.

Defect Summary

<img width="846" height="122" alt="image" src="https://github.com/user-attachments/assets/be2d69de-50a1-4e12-8726-b4ecff8b54fb" />

Retest Status

The defects were documented during testing and verified through manual execution of the application. Corrections had not been implemented at the time of testing, therefore both defects remain in an Open state.

