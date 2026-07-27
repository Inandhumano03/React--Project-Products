import {
    useCallback,
    useEffect,
    useState,
} from "react";

import { toast } from "react-toastify";

import {
    getProfile,
    updateProfile as updateProfileService,
} from "../services/profile.service";

import type {
    UserProfile,
    UpdateProfilePayload,
} from "../profile.types";

export const useProfile = () => {

    const [profile, setProfile] =
        useState<UserProfile | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    /* ---------------------------------------------------------------------- */
    /*                         Logged In User                                 */
    /* ---------------------------------------------------------------------- */

    const storedUser =
        localStorage.getItem("user");

    const currentUser =
        storedUser
            ? JSON.parse(storedUser)
            : null;

    const userId =
        currentUser?.id;

    /* ---------------------------------------------------------------------- */
    /*                              Fetch Profile                             */
    /* ---------------------------------------------------------------------- */

    const fetchProfile =
        useCallback(async () => {

            if (!userId) {

                setError(
                    "User not found.",
                );

                setLoading(false);

                return;

            }

            try {

                setLoading(true);

                setError(null);

                const response =
                    await getProfile(
                        userId,
                    );

                console.log(
                    "GET PROFILE RESPONSE:",
                    response,
                );

                setProfile(
                    response.user,
                );

            } catch (err) {

                console.error(err);

                setError(
                    "Unable to load profile.",
                );

                toast.error(
                    "Unable to load profile.",
                );

            } finally {

                setLoading(false);

            }

        }, [userId]);

    useEffect(() => {

        fetchProfile();

    }, [fetchProfile]);

    /* ---------------------------------------------------------------------- */
    /*                             Update Profile                             */
    /* ---------------------------------------------------------------------- */

    const updateProfile =
        async (
            payload: UpdateProfilePayload,
        ) => {

            if (!userId) {

                toast.error(
                    "User not found.",
                );

                return;

            }

            try {

                setLoading(true);

                console.log(
                    "PROFILE PAYLOAD:",
                    payload,
                );

                const response =
                    await updateProfileService(
                        userId,
                        payload,
                    );

                console.log(
                    "UPDATE RESPONSE:",
                    response,
                );

                setProfile(
                    response.user,
                );

                toast.success(
                    "Profile updated successfully.",
                );

            } catch (err) {

                console.error(err);

                toast.error(
                    "Unable to update profile.",
                );

            } finally {

                setLoading(false);

            }

        };

    return {

        profile,

        loading,

        error,

        refreshProfile:
            fetchProfile,

        updateProfile,

    };

};