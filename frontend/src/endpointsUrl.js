const baseURL = "https://localhost:7054";

//..app health
export const urlHealth = `${baseURL}/health`;

//..abac
export const urlAbacTest = `${baseURL}/abac`;

//.access model
export const urlAccessmodel = `${baseURL}/access-model`;
export const urlGetUserRole = `${baseURL}/getUserRole`;

//..profile
export const urlProfile = `${baseURL}/profile`;
export const urlEditProfile = `${baseURL}/edit-profile`;

//..about
export const urlAbout = `${baseURL}/about`;

//adminPage
export const urlAdmin = `${baseURL}/admin`;
export const urlAllRolles = `${urlAdmin}/all-roles`;
export const urlPolicies = `${urlAdmin}/policies`;
export const urlAllUsers = `${urlAdmin}/users`;

//...policy 
export const urlDeletePolicy = `${urlAdmin}/delete-policy`;
export const urlAddPolicy = `${urlAdmin}/add-policy`;

//..role
export const urlDeleteRole = `${urlAdmin}/delete-role`;
export const urlAddRole = `${urlAdmin}/add-role`;

//..user
export const urlAddUser = `${urlAdmin}/add-user`;
export const urlDeleteUser = `${urlAdmin}/delete-user`;
export const urlChangeRole = `${urlAdmin}/change-role`;
