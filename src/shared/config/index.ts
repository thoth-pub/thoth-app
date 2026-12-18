import { CurrencyCode } from '../constants/currencies';
import { LanguageTypeAlt } from '../constants/languages';
import { MINUTE } from '../constants/time';

export const appConfig = {
  query: {
    staleTime: 5 * MINUTE,
    gcTime: 30 * MINUTE,
  },
  meta: {
    title: 'Thoth Metadata Management Platform',
    description: ' Metadata Management Platform',
  },
  thothLink: 'https://thoth.pub/',
  cc4Link: 'https://creativecommons.org/licenses/by/4.0/',
  publicDomainLink: 'https://creativecommons.org/public-domain/cc0/',
  metaDataPrefix: 'https://export.thoth.pub/specifications/',
  // Work front covers must be JPEG: downstream distribution platforms only
  // support JPEG covers. Filenames may end in .jpg or .jpeg; hosted covers are
  // canonicalized to .jpg by the API. Additional-resource images are
  // unaffected (see additionalResourceFileTypesByResourceType.IMAGE below).
  supportedCoverImageMimeTypes: ['image/jpeg'],
  supportedCoverImageExtensions: ['.jpg', '.jpeg'],
  supportedCoverImageAccept: 'image/jpeg,.jpg,.jpeg',
  supportedPdfFileTypes: ['application/pdf', 'application/octet-stream'],
  supportedEpubFileTypes: ['application/epub+zip', 'application/zip', 'application/octet-stream'],
  supportedHtmlFileTypes: ['text/html', 'application/zip', 'application/octet-stream'],
  supportedXmlFileTypes: ['application/xml', 'text/xml', 'application/zip', 'application/octet-stream'],
  supportedDocxFileTypes: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/octet-stream',
  ],
  supportedMobiFileTypes: ['application/x-mobipocket-ebook', 'application/octet-stream'],
  supportedAzw3FileTypes: ['application/vnd.amazon.ebook', 'application/octet-stream'],
  supportedFictionBookFileTypes: ['application/fictionbook2+zip', 'application/zip', 'application/octet-stream'],
  supportedMP3FileTypes: ['audio/mp3', 'audio/mpeg', 'application/octet-stream'],
  supportedWavFileTypes: ['audio/wav', 'audio/x-wav', 'application/octet-stream'],
  supportedVideoFileTypes: [
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'video/x-msvideo',
    'video/x-matroska',
    'video/ogg',
  ],
  // Canonical filename extensions per format, lowercase and dot-prefixed.
  // Used only when the browser reports an empty File.type (a non-empty MIME
  // type is authoritative) and advertised in the pickers' `accept` lists so
  // MIME-unknown formats stay selectable.
  supportedPdfFileExtensions: ['.pdf'],
  supportedEpubFileExtensions: ['.epub'],
  supportedHtmlFileExtensions: ['.html', '.htm'],
  supportedXmlFileExtensions: ['.xml'],
  supportedDocxFileExtensions: ['.docx'],
  supportedMobiFileExtensions: ['.mobi'],
  supportedAzw3FileExtensions: ['.azw3'],
  // The GraphQL schema documents FICTION_BOOK as ".fb2, .fb3, .fbz"; .fb2.zip
  // is the standard zipped form (the MIME list already accepts zip archives).
  supportedFictionBookFileExtensions: ['.fb2', '.fb2.zip', '.fb3', '.fbz'],
  supportedMP3FileExtensions: ['.mp3'],
  supportedWavFileExtensions: ['.wav'],
  supportedVideoFileExtensions: ['.mp4', '.webm', '.mov', '.avi', '.mkv', '.ogv'],
  additionalResourceFileTypesByResourceType: {
    AUDIO: ['audio/mp3', 'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/x-m4a', 'audio/flac'],
    VIDEO: ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-m4v'],
    IMAGE: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'image/tiff'],
    DOCUMENT: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'application/rtf',
    ],
    DATASET: [
      'text/csv',
      'text/tab-separated-values',
      'application/json',
      'application/zip',
      'application/vnd.apache.parquet',
    ],
    SPREADSHEET: [
      'text/csv',
      'text/tab-separated-values',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.oasis.opendocument.spreadsheet',
    ],
  } as Record<string, string[]>,
  // Same per-resource-type shape as the MIME map above: the extensions of the
  // MIME types each resource type already permits.
  additionalResourceFileExtensionsByResourceType: {
    AUDIO: ['.mp3', '.wav', '.ogg', '.oga', '.m4a', '.flac'],
    VIDEO: ['.mp4', '.webm', '.mov', '.m4v'],
    IMAGE: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.tif', '.tiff'],
    DOCUMENT: ['.pdf', '.doc', '.docx', '.txt', '.rtf'],
    DATASET: ['.csv', '.tsv', '.json', '.zip', '.parquet'],
    SPREADSHEET: ['.csv', '.tsv', '.xls', '.xlsx', '.ods'],
  } as Record<string, string[]>,
  additionalResourceUploadableTypes: ['AUDIO', 'VIDEO', 'IMAGE', 'DOCUMENT', 'DATASET', 'SPREADSHEET'],
  maxAdditionalResourceFileSize: 5368709120,
  data: {
    itemsPerRequestLimit: 20,
    maxItemsPerRequestLimit: 100,
    maxImprintsPerRequestLimit: 1000,
  },
  fieldsDebounceDelay: 1000,
  validations: {
    doiPrefix: 'https://doi.org/',
    protocolPrefixHttps: 'https://',
    protocolPrefixHttp: 'http://',
    rorPrefix: 'https://ror.org/',
    orcidPrefix: 'https://orcid.org/',
  },
  dataApi: {
    textSeparator: '_',
    pageBreakdownSeparator: '+',
  },
  animation: {
    duration: 0.5,
  },
  dateFormat: 'YYYY-MM-DD',
  dateTimeFormat: 'YYYY-MM-DD HH:mm:ss',
  tableDateFormat: 'YY-MM-DD HH:mm',
  defaultId: '0000-0000-0000-0000',
  tables: {
    maxPreviewLength: 150,
  },
  maxShortAbstractChars: 350,
  maxLongAbstractPreviewChars: 500,
  minFileSize: 6250,
  maxFileSize: 50000000,
  maxPublicationFileSize: 5368709120,
  maxAccessibilityReportFileSize: 20971520,
  supportedAccessibilityReportFileTypes: ['text/html', 'application/pdf'],
  supportedAccessibilityReportFileExtensions: ['.html', '.htm', '.pdf'],
  maxFeaturedVideoFileSize: 5368709120,
  minItemsCountForDragAndDrop: 2,
  maxCsvContributorsCount: 20 as const,
  maxBulkChaptersCount: 100,
  persistentStorage: {
    prefix: 'thoth_app',
    // Ordinary publisher users' active-publisher selection. Unchanged by
    // APP-ADM-01: same key, same persistence and fallback semantics.
    activePublisherIdKey: 'activePublisherIdKey',
    // APP-ADM-01 (ADR-0010): the superuser publisher OPERATING CONTEXT is a
    // different lifecycle concept from the ordinary selection above, so it gets
    // its own storage identity and must never be conflated with it. It holds a
    // publisher id and nothing else - no token, credential or role claim - and
    // the authenticated root landing always clears it before Admin is entered.
    staffPublisherContextIdKey: 'staffPublisherContextIdKey',
  },
  publisherDefaultValues: {
    defaultCurrency: CurrencyCode.enum.Gbp,
    defaultLocale: LanguageTypeAlt.enum.En,
  },
  titles: {
    terminalPunctuation: ['?', '!', ':', '.'],
  },
};
