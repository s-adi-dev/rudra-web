const DRIVE_FILE_PATH_REGEX = /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/;
const DRIVE_OPEN_ID_REGEX = /[?&]id=([a-zA-Z0-9_-]+)/;
const GOOGLEUSERCONTENT_PATH_REGEX = /googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/;

const buildImageProxyUrl = (fileId: string): string => {
  return `/api/image-proxy?id=${encodeURIComponent(fileId)}`;
};

export const extractDriveFileId = (rawUrl: string): string | null => {
  if (!rawUrl) {
    return null;
  }

  const filePathMatch = rawUrl.match(DRIVE_FILE_PATH_REGEX);
  const openIdMatch = rawUrl.match(DRIVE_OPEN_ID_REGEX);
  const userContentMatch = rawUrl.match(GOOGLEUSERCONTENT_PATH_REGEX);

  return filePathMatch?.[1] || openIdMatch?.[1] || userContentMatch?.[1] || null;
};

export const getRenderableImageUrls = (rawUrl: string): string[] => {
  const fileId = extractDriveFileId(rawUrl);

  if (!fileId) {
    return [rawUrl];
  }

  return [
    buildImageProxyUrl(fileId),
    `https://lh3.googleusercontent.com/d/${fileId}=w2000`,
    `https://drive.google.com/uc?export=view&id=${fileId}`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w2000`,
    rawUrl,
  ];
};

export const toRenderableImageUrl = (rawUrl: string): string => {
  return getRenderableImageUrls(rawUrl)[0] || rawUrl;
};
