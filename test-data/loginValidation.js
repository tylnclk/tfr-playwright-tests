export const requiredFieldMessage = 'This field is required';

export const emptyFieldCases = [
    { name: 'the username and the password fields are empty', username: '', password: '', expectedErrors: 2 },
    { name: 'only the username field is empty', username: '', password: 'any-value', expectedErrors: 1 },
    { name: 'only the password field is empty', username: 'any-user', password: '', expectedErrors: 1 },
];
