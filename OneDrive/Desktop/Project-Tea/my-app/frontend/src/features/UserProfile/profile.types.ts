/* -------------------------------------------------------------------------- */
/*                                User Profile                                */
/* -------------------------------------------------------------------------- */

export interface UserProfile {

    id: number;

    firstName: string;

    lastName: string;

    email: string;

    dateOfBirth: string | null;

    phoneNumber: string;

    address: string | null;

    qualification: string | null;

    profilePic: string | null;

    accountStatus: string;

    lastLogin: string | null;

    roleId: number;

    createdAt: string;

    updatedAt: string;

}

/* -------------------------------------------------------------------------- */
/*                             Update Payload                                 */
/* -------------------------------------------------------------------------- */

export interface UpdateProfilePayload {

    firstName: string;

    lastName: string;

    email: string;

    phoneNumber: string;

    dateOfBirth: string | null;

    address: string | null;

    qualification: string | null;

    profilePic: string | null;

    accountStatus: string;

    roleId: number;

}