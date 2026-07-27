import {
    User,
    FileText,
} from "lucide-react";

import TextInput from "./TextInput";
import DateInput from "./DateInput";
import AddressInput from "./AddressInput";

import type {
    UserProfile,
} from "../profile.types";

interface PersonalInformationProps {

    form: UserProfile;

    onChange: (
        value: UserProfile,
    ) => void;

}

const PersonalInformation = ({

    form,

    onChange,

}: PersonalInformationProps) => {

    /* ---------------------------------------------------------------------- */
    /*                              Update Field                              */
    /* ---------------------------------------------------------------------- */

    const updateField = <
        K extends keyof UserProfile
    >(
        key: K,
        value: UserProfile[K],
    ) => {

        onChange({

            ...form,

            [key]: value,

        });

    };

    /* ---------------------------------------------------------------------- */
    /*                               Component                                */
    /* ---------------------------------------------------------------------- */

    return (

        <div
            className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                shadow-xl
            "
        >

            {/* ------------------------------------------------------------------ */}
            {/* Header                                                             */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    mb-8
                    flex
                    items-center
                    gap-3
                "
            >

                <User
                    size={24}
                    className="text-amber-400"
                />

                <div>

                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-white
                        "
                    >
                        Personal Information
                    </h2>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-zinc-400
                        "
                    >
                        Keep your account information
                        up to date.
                    </p>

                </div>

            </div>

                        {/* ------------------------------------------------------------------ */}
            {/* Personal Details Form                                              */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    grid
                    gap-6
                    md:grid-cols-2
                "
            >

                <TextInput
                    label="First Name"
                    value={form?.firstName ?? ""}
                    placeholder="Enter first name"
                    onChange={(value) =>
                        updateField(
                            "firstName",
                            value,
                        )
                    }
                />

                <TextInput
                    label="Last Name"
                    value={form?.lastName ?? ""}
                    placeholder="Enter last name"
                    onChange={(value) =>
                        updateField(
                            "lastName",
                            value,
                        )
                    }
                />

                <TextInput
                    label="Email Address"
                    value={form?.email ?? ""}
                    disabled
                    onChange={() => {}}
                />

                <TextInput
                    label="Phone Number"
                    value={form?.phoneNumber ?? ""}
                    placeholder="Enter phone number"
                    onChange={(value) =>
                        updateField(
                            "phoneNumber",
                            value,
                        )
                    }
                />

                <DateInput
                    label="Date of Birth"
                    value={form?.dateOfBirth ?? ""}
                    onChange={(value) =>
                        updateField(
                            "dateOfBirth",
                            value,
                        )
                    }
                />

                <TextInput
                    label="Qualification"
                    value={
                        form.qualification ??
                        ""
                    }
                    placeholder="Highest Qualification"
                    onChange={(value) =>
                        updateField(
                            "qualification",
                            value,
                        )
                    }
                />

            </div>

            {/* ------------------------------------------------------------------ */}
            {/* Address                                                            */}
            {/* ------------------------------------------------------------------ */}

            <div className="mt-8">

                <AddressInput
                    value={
                        form.address ??
                        ""
                    }
                    onChange={(value) =>
                        updateField(
                            "address",
                            value,
                        )
                    }
                />

            </div>

            {/* ------------------------------------------------------------------ */}
            {/* Read Only Information                                              */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    mt-8
                    rounded-2xl
                    border
                    border-amber-500/20
                    bg-amber-500/10
                    p-5
                "
            >

                <div
                    className="
                        flex
                        items-start
                        gap-3
                    "
                >

                    <FileText
                        size={20}
                        className="
                            mt-0.5
                            text-amber-400
                        "
                    />

                    <div>

                        <h4
                            className="
                                font-semibold
                                text-amber-300
                            "
                        >
                            Read Only Information
                        </h4>

                        <p
                            className="
                                mt-2
                                text-sm
                                leading-6
                                text-amber-200/90
                            "
                        >
                            Email Address,
                            Role,
                            Account Status,
                            Last Login,
                            Created Date,
                            and Updated Date
                            are managed by the
                            system and cannot
                            be modified from
                            your profile.
                        </p>

                    </div>

                </div>

            </div>
                    </div>

    );

};

export default PersonalInformation;