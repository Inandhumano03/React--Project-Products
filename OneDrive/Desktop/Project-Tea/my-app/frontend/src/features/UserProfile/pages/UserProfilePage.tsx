import {
    useEffect,
    useState,
} from "react";

import { toast } from "react-toastify";

import Container from "../../../components/common/Container";

import ProfileHeader from "../components/ProfileHeader";
import ProfileAvatar from "../components/ProfileAvatar";
import PersonalInformation from "../components/PersonalInformation";
import AccountInformation from "../components/AccountInformation";
import ProfileActions from "../components/ProfileActions";
import ProfileSkeleton from "../components/ProfileSkeleton";

import { useProfile } from "../hooks/useProfile";

import type {
    UserProfile,
} from "../profile.types";

const UserProfilePage = () => {

    const {

        profile,

        loading,

        updateProfile,

        refreshProfile,

    } = useProfile();

    const [form, setForm] =
        useState<UserProfile | null>(null);

    const [saving, setSaving] =
        useState(false);

    /* ---------------------------------------------------------------------- */
    /*                        Populate Form From API                          */
    /* ---------------------------------------------------------------------- */

    useEffect(() => {

        if (!profile) {

            return;

        }

        setForm(profile);

    }, [profile]);
        /* ---------------------------------------------------------------------- */
    /*                              Loading State                             */
    /* ---------------------------------------------------------------------- */

    if (loading || !form) {

        return <ProfileSkeleton />;

    }
        /* ---------------------------------------------------------------------- */
    /*                              Save Profile                              */
    /* ---------------------------------------------------------------------- */

    /* ---------------------------------------------------------------------- */
/*                              Save Profile                              */
/* ---------------------------------------------------------------------- */

const handleSave = async () => {

    if (!form) {
        return;
    }

    try {

        setSaving(true);

        await updateProfile({

            firstName: form.firstName,

            lastName: form.lastName,

            email: form.email,

            phoneNumber: form.phoneNumber,

            dateOfBirth: form.dateOfBirth,

            address: form.address,

            qualification: form.qualification,

            profilePic: form.profilePic,

            accountStatus: form.accountStatus,

            roleId: form.roleId,

        });

        await refreshProfile();

        toast.success(
            "Profile updated successfully."
        );

    } catch (error) {

        console.error(error);

        toast.error(
            "Failed to update profile."
        );

    } finally {

        setSaving(false);

    }

};
    /* ---------------------------------------------------------------------- */
    /*                             Cancel Changes                             */
    /* ---------------------------------------------------------------------- */

    const handleCancel = () => {

        if (!profile) {
            return;
        }

        setForm(profile);

        toast.info(
            "Changes discarded."
        );

    };
    /* ---------------------------------------------------------------------- */
    /*                               Page UI                                  */
    /* ---------------------------------------------------------------------- */

    return (

        <section
            className="
                min-h-screen
                bg-[#100E0C]
                py-12
            "
        >

            <Container>

                <div className="space-y-10">

                    {/* ---------------------------------------------------------- */}
                    {/* Header */}
                    {/* ---------------------------------------------------------- */}

                    <ProfileHeader />

                    {/* ---------------------------------------------------------- */}
                    {/* Main Layout */}
                    {/* ---------------------------------------------------------- */}

                    <div
                        className="
                            grid
                            gap-8
                            lg:grid-cols-[340px_1fr]
                            xl:grid-cols-[380px_1fr]
                        "
                    >

                        {/* ------------------------------------------------------ */}
                        {/* Left Column */}
                        {/* ------------------------------------------------------ */}

                        <div
                            className="
                                space-y-6
                            "
                        >

                            <ProfileAvatar
                                profile={form}
                            />

                        </div>

                        {/* ------------------------------------------------------ */}
                        {/* Right Column */}
                        {/* ------------------------------------------------------ */}

                        <div
                            className="
                                space-y-8
                            "
                        >

                            {/* Personal Information */}

                            <PersonalInformation
                                form={form}
                                onChange={setForm}
                            />
                                                        {/* -------------------------------------------------- */}
                            {/* Account Information */}
                            {/* -------------------------------------------------- */}

                            <AccountInformation
                                profile={form}
                            />

                            {/* -------------------------------------------------- */}
                            {/* Actions */}
                            {/* -------------------------------------------------- */}

                            <ProfileActions
                                onSave={handleSave}
                                onCancel={handleCancel}
                                loading={saving}
                            />

                        </div>

                    </div>

                </div>

            </Container>

        </section>

    );

};

export default UserProfilePage;