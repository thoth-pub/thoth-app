import { graphql } from '@/gql';

export const CREATE_CONTACT = graphql(`
  mutation CreateContact($data: NewContact!) {
    createContact(data: $data) {
      contactId
      contactType
      email
    }
  }
`);

export const UPDATE_CONTACT = graphql(`
  mutation UpdateContact($data: PatchContact!) {
    updateContact(data: $data) {
      contactId
      contactType
      email
    }
  }
`);

export const DELETE_CONTACT = graphql(`
  mutation DeleteContact($contactId: Uuid!) {
    deleteContact(contactId: $contactId) {
      contactId
    }
  }
`);

export const CREATE_PUBLISHER = graphql(`
  mutation CreatePublisher($data: NewPublisher!) {
    createPublisher(data: $data) {
      publisherId
    }
  }
`);

// thoth-app#355: sets or clears a publisher's metrics dashboard URL. The API allows it to superusers
// only and decides that on every call. `null` clears the URL; any other value, an empty string
// included, is validated by the API and stored exactly as given. `updatePublisher` can neither set nor
// clear this field (thoth-pub/thoth#1061), which is why it has a mutation of its own.
export const SET_PUBLISHER_METRICS_DASHBOARD_URL = graphql(`
  mutation SetPublisherMetricsDashboardUrl($publisherId: Uuid!, $metricsDashboardUrl: String) {
    setPublisherMetricsDashboardUrl(publisherId: $publisherId, metricsDashboardUrl: $metricsDashboardUrl) {
      publisherId
      metricsDashboardUrl
    }
  }
`);

// APP-01B: complete replace of a publisher's desired service configuration, not a
// patch. `expectedUpdatedAt` is the version token read for the edit session, and
// the response is the server-normalized configuration that becomes the new client
// truth (including its fresh `updatedAt`).
export const REPLACE_PUBLISHER_SERVICE_CONFIGURATION = graphql(`
  mutation ReplacePublisherServiceConfiguration($data: ReplacePublisherServiceConfigurationInput!) {
    replacePublisherServiceConfiguration(data: $data) {
      subscriptionPackage
      effectiveCapabilities
      enabledDistributionPlatforms {
        platform
      }
      updatedAt
    }
  }
`);
