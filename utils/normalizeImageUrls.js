const LOCAL_IMAGE_URL =
    /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0)(?::\d+)?(?=\/|$)/i;

const normalizeImageUrl = (req, imageUrl) => {
    if (typeof imageUrl !== "string" || imageUrl.length === 0) {
        return imageUrl;
    }

    const apiOrigin = `${req.protocol}://${req.get("host")}`;

    if (imageUrl.startsWith("/images/")) {
        return `${apiOrigin}${imageUrl}`;
    }

    return imageUrl.replace(LOCAL_IMAGE_URL, apiOrigin);
};

const normalizeImageUrls = (req, value) => {
    if (Array.isArray(value)) {
        return value.map((item) => normalizeImageUrls(req, item));
    }

    if (!value || typeof value !== "object") {
        return value;
    }

    const plainValue =
        typeof value.toObject === "function" ? value.toObject() : value;
    const prototype = Object.getPrototypeOf(plainValue);

    if (prototype !== Object.prototype && prototype !== null) {
        return plainValue;
    }

    return Object.entries(plainValue).reduce((normalized, [key, item]) => {
        if (key === "image" && typeof item === "string") {
            normalized[key] = normalizeImageUrl(req, item);
        } else if (key === "images" && Array.isArray(item)) {
            normalized[key] = item.map((image) => normalizeImageUrl(req, image));
        } else {
            normalized[key] = normalizeImageUrls(req, item);
        }

        return normalized;
    }, {});
};

module.exports = { normalizeImageUrl, normalizeImageUrls };
