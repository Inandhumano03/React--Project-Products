import { ID } from "appwrite";

import storage from "../../lib/appwrite/storage";

import {
    APPWRITE_BUCKET_ID,
} from "../../lib/appwrite/appwrite.constants";

/* -------------------------------------------------------------------------- */
/*                              Upload Image                                  */
/* -------------------------------------------------------------------------- */

export const uploadImage = async (
    file: File,
) => {

    const uploadedFile =
        await storage.createFile(
            APPWRITE_BUCKET_ID,
            ID.unique(),
            file,
        );

    return uploadedFile;

};

/* -------------------------------------------------------------------------- */
/*                              Delete Image                                  */
/* -------------------------------------------------------------------------- */

export const deleteImage = async (
    fileId: string,
) => {

    await storage.deleteFile(
        APPWRITE_BUCKET_ID,
        fileId,
    );

};

/* -------------------------------------------------------------------------- */
/*                           Get Preview URL                                  */
/* -------------------------------------------------------------------------- */

export const getImagePreview = (
    fileId: string,
) => {

    return storage.getFilePreview(
        APPWRITE_BUCKET_ID,
        fileId,
        600,
        600,
    );

};

/* -------------------------------------------------------------------------- */
/*                             Get View URL                                   */
/* -------------------------------------------------------------------------- */

export const getImageView = (
    fileId: string,
) => {

    return storage.getFileView(
        APPWRITE_BUCKET_ID,
        fileId,
    );

};