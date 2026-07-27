import api from "../../../services/api";

import type {
    UserProfile,
    UpdateProfilePayload,
} from "../profile.types";

/* -------------------------------------------------------------------------- */
/*                              Response Types                                */
/* -------------------------------------------------------------------------- */

interface UserProfileResponse {

    user: UserProfile;

    message?: string;

}

/* -------------------------------------------------------------------------- */
/*                               Get Profile                                  */
/* -------------------------------------------------------------------------- */

export const getProfile = async (
    userId: number,
): Promise<UserProfileResponse> => {

    const response = await api.get(
        `/users/${userId}`,
    );

    return response.data;

};

/* -------------------------------------------------------------------------- */
/*                              Update Profile                                */
/* -------------------------------------------------------------------------- */

export const updateProfile = async (
    userId: number,
    payload: UpdateProfilePayload,
): Promise<UserProfileResponse> => {

    console.log("SERVICE PAYLOAD:", payload);

    const response = await api.put(
        `/users/${userId}`,
        payload,
    );

    return response.data;

};