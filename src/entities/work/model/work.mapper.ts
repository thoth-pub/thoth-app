import { appConfig } from '@/src/shared/config';
import type { BaseMapper } from '@/src/shared/interfaces';
import {
  convertArabicToRoman,
  convertDateToFormattedDate,
  convertOrchidIdToText,
  convertRomanToArabic,
  isBookChapter,
  isDefaultId,
} from '@/src/shared/utils';
import { emptyToNull } from '@/src/shared/utils/strings';

import { AbstractDtoMapper } from '../../abstract/model/abstract.mapper';
import { AdditionalResourceDtoMapper } from '../../additional-resource/model/additional-resource.mapper';
import { AwardDtoMapper } from '../../award/model/award.mapper';
import { BookReviewDtoMapper } from '../../book-review/model/book-review.mapper';
import { WorkContribution } from '../../contribution/model/contribution.types';
import { EndorsementDtoMapper } from '../../endorsement/model/endorsement.mapper';
import { FeaturedVideoDtoMapper } from '../../featured-video/model/featured-video.mapper';
import { FundingDtoMapper } from '../../funding/model/funding.mapper';
import { ReferenceDtoMapper } from '../../reference/model/reference.mapper';
import { SubjectDtoMapper } from '../../subject/model/subject.mapper';
import { TitleDtoMapper } from '../../title/model/title.mapper';
import type { WorkContributionDto, WorkDto, WorkEntity } from './work.types';

const { pageBreakdownSeparator } = appConfig.dataApi;

/** The largest total page count a GraphQL `Int` (signed 32-bit) can carry. */
const MAX_PAGE_COUNT = 2147483647;

/**
 * The largest front- or back-matter count the pinned `roman-numerals` serializer can write: it throws above 3999, and
 * `convertArabicToRoman` turns that throw into an empty component, so a larger count is refused before conversion.
 */
const MAX_MATTER_COUNT = 3999;

/** Refuses a count that is not a whole number from 0 to `max`, rather than rounding, clamping or dropping it. */
const assertPageCount = (label: string, value: number, max: number) => {
  if (!Number.isInteger(value) || value < 0 || value > max) {
    throw new Error(`The Work's ${label} must be a whole number from 0 to ${max}, not ${value}`);
  }
};

/**
 * The page breakdown a Work's counts are written as: front matter, main content and back matter, in that order, where
 * `pageCount` is the total and the main content is what the front and back matter leave of it. Front and back matter
 * are lowercase Roman numerals and an absent one is an empty component, never `nulla`; a Work without front or back
 * matter has no breakdown, its total alone saying everything:
 *
 * - 302 pages, 24 front, 0 back  -> `xxiv+278`
 * - 302 pages, 0 front, 10 back  -> `+292+x`
 * - 302 pages, 24 front, 10 back -> `xxiv+268+x`
 * - 26 pages, 0 front, 0 back    -> `null`
 *
 * Counts the breakdown cannot state exactly throw here, before any DTO exists, so no mutation can carry them.
 */
const toPageBreakdown = (pageCount: number, frontmatterCount: number, backmatterCount: number): string | null => {
  assertPageCount('page count', pageCount, MAX_PAGE_COUNT);
  assertPageCount('front matter count', frontmatterCount, MAX_MATTER_COUNT);
  assertPageCount('back matter count', backmatterCount, MAX_MATTER_COUNT);

  if (frontmatterCount === 0 && backmatterCount === 0) return null;

  if (pageCount === 0) {
    throw new Error(
      `The Work's front matter (${frontmatterCount}) and back matter (${backmatterCount}) pages need a total page count`,
    );
  }

  // A whole number, as its three terms are; negative exactly when the front and back matter exceed the total.
  const mainCount = pageCount - frontmatterCount - backmatterCount;

  if (mainCount < 0) {
    throw new Error(
      `The Work's front matter (${frontmatterCount}) and back matter (${backmatterCount}) pages exceed its total page count (${pageCount})`,
    );
  }

  const components = [frontmatterCount > 0 ? convertArabicToRoman(frontmatterCount).toLowerCase() : '', `${mainCount}`];

  if (backmatterCount > 0) components.push(convertArabicToRoman(backmatterCount).toLowerCase());

  return components.join(pageBreakdownSeparator);
};

const additionalResourceMapper = new AdditionalResourceDtoMapper();
const awardMapper = new AwardDtoMapper();
const bookReviewMapper = new BookReviewDtoMapper();
const endorsementMapper = new EndorsementDtoMapper();
const featuredVideoMapper = new FeaturedVideoDtoMapper();
const fundingMapper = new FundingDtoMapper();
const referenceMapper = new ReferenceDtoMapper();
const subjectMapper = new SubjectDtoMapper();
const titleMapper = new TitleDtoMapper();
const abstractMapper = new AbstractDtoMapper();

export class WorkDtoMapper implements BaseMapper<WorkEntity, WorkDto> {
  toEntity(dto: WorkDto): WorkEntity {
    const {
      workId,
      workType,
      titles = [],
      abstracts = [],
      updatedAt,
      doi,
      lccn,
      oclc,
      bibliographyNote,
      generalNote,
      toc,
      imprint,
      imprintId,
      workStatus,
      edition,
      license,
      copyrightHolder,
      landingPage,
      coverUrl,
      coverCaption,
      publicationDate,
      withdrawnDate,
      imageCount,
      tableCount,
      audioCount,
      videoCount,
      pageCount,
      pageBreakdown,
      reference,
      lastPage,
      firstPage,
      workRelationId = null,
      place,
      contributions = [],
      languages = [],
      fundings = [],
      publications = [],
      references = [],
      subjects = [],
      issues = [],
      awards = [],
      additionalResources = [],
      bookReviews = [],
      endorsements = [],
      featuredVideo = null,
    } = dto;

    // The API's `pageCount` is the total. Only the outer components are read from the breakdown, so a legacy middle
    // component, or one that disagrees with the total, never makes a Work unreadable; a legacy `nulla` reads as 0.
    const [frontmatterCount = '', , backmatterCount = ''] =
      pageBreakdown?.split(pageBreakdownSeparator).map((component) => component.trim()) ?? [];
    const frontmatterValue = convertRomanToArabic(frontmatterCount);
    const backmatterValue = convertRomanToArabic(backmatterCount);

    return {
      id: workId,
      type: workType,
      titles: titles.map(titleMapper.toEntity),
      abstracts: abstracts.map(abstractMapper.toEntity),
      updatedAt,
      doi: doi ?? '',
      lccn: lccn ?? '',
      oclc: oclc ?? '',
      bibliographyNote: bibliographyNote ?? '',
      generalNote: generalNote ?? '',
      toc: toc ?? '',
      publisherName: imprint?.publisher?.publisherName ?? '',
      imprintName: imprint?.imprintName ?? '',
      imprintId,
      status: workStatus,
      edition,
      license: license ?? null,
      reference: reference ?? '',
      copyrightHolder,
      landingPage,
      coverUrl,
      coverCaption: coverCaption ?? '',
      relationId: workRelationId,
      publicationDate: publicationDate ?? null,
      withdrawnDate: withdrawnDate ?? null,
      imageCount: imageCount ?? 0,
      tableCount: tableCount ?? 0,
      audioCount: audioCount ?? 0,
      videoCount: videoCount ?? 0,
      pageCount: pageCount ?? 0,
      frontmatterCount: frontmatterValue,
      backmatterCount: backmatterValue,
      firstPage: firstPage ?? '',
      lastPage: lastPage ?? '',
      place: place ?? '',
      fundings: fundings.map(fundingMapper.toEntity),
      references: references.map(referenceMapper.toEntity),
      additionalResources: additionalResources.map((r) => additionalResourceMapper.toEntity(r)),
      awards: awards.map(awardMapper.toEntity),
      bookReviews: bookReviews.map((r) => bookReviewMapper.toEntity(r)),
      endorsements: endorsements.map((r) => endorsementMapper.toEntity(r)),
      featuredVideo: featuredVideo ? featuredVideoMapper.toEntity(featuredVideo) : null,
      subjects: subjects.map(subjectMapper.toEntity),
      languages: languages.map(({ languageCode, languageRelation, languageId }) => ({
        code: languageCode,
        relation: languageRelation,
        id: languageId,
      })),
      contributions: contributions
        .map(
          ({
            fullName,
            lastName,
            firstName,
            contributionId,
            contributorId,
            contributionType,
            mainContribution,
            contributionOrdinal,
            biographies,
            contributor: { orcid, website = '' },
            affiliations = [],
          }) => ({
            fullName,
            lastName,
            firstName: firstName ?? '',
            id: contributionId,
            contributionId,
            contributorId,
            type: contributionType,
            isMain: mainContribution,
            orderNumber: contributionOrdinal,
            biographies: biographies.map((bio) => ({
              id: bio.biographyId,
              canonical: bio.canonical,
              content: bio.content,
              localeCode: bio.localeCode,
              contributionId: bio.contributionId,
            })),
            orcidId: orcid ? convertOrchidIdToText(orcid) : '',
            website: website ?? '',
            affiliations: affiliations.map(
              ({
                institution: { institutionName, institutionId, ror = '' },
                position = '',
                affiliationId,
                affiliationOrdinal,
              }) => ({
                contributionId,
                id: affiliationId,
                institutionName: institutionName,
                institutionId: institutionId,
                rorId: ror,
                position: position ?? '',
                orderNumber: affiliationOrdinal,
              }),
            ),
          }),
        )
        .sort((a, b) => a.orderNumber - b.orderNumber),
      publications: publications.map(
        ({
          publicationId,
          isbn,
          publicationType,
          updatedAt,
          widthMm,
          widthIn,
          heightMm,
          heightIn,
          depthMm,
          depthIn,
          weightG,
          weightOz,
          prices = [],
          locations = [],
          accessibilityAdditionalStandard,
          accessibilityException,
          accessibilityReportUrl,
          accessibilityStandard,
          file,
          accessibilityReportFile,
        }) => ({
          id: publicationId,
          isbn: isbn ?? '',
          type: publicationType,
          updatedAt,
          doi: doi,
          publisherName: imprint?.publisher?.publisherName ?? '',
          titles: titles.map(titleMapper.toEntity),
          width: widthMm ?? 0,
          widthIn: widthIn ?? 0,
          height: heightMm ?? 0,
          heightIn: heightIn ?? 0,
          depth: depthMm ?? 0,
          depthIn: depthIn ?? 0,
          weight: weightG ?? 0,
          weightOz: weightOz ?? 0,
          accessibilityReportUrl: accessibilityReportUrl ?? '',
          accessibilityAdditionalStandard: accessibilityAdditionalStandard ?? null,
          accessibilityException: accessibilityException ?? null,
          accessibilityStandard: accessibilityStandard ?? null,
          fileUrl: file?.cdnUrl ?? null,
          accessibilityReportFileUrl: accessibilityReportFile?.cdnUrl ?? null,
          prices: prices.map(({ unitPrice, priceId, currencyCode }) => ({
            id: priceId,
            currencyCode,
            unitPrice,
          })),
          locations: locations.map(({ locationId, canonical, fullTextUrl, landingPage, locationPlatform }) => ({
            id: locationId,
            canonical,
            fullTextUrl: fullTextUrl ?? '',
            landingPage: landingPage ?? '',
            locationPlatform,
          })),
        }),
      ),
      issues: issues.map(({ issueId, issueOrdinal, series }) => ({
        id: issueId,
        ordinal: issueOrdinal,
        seriesId: series.seriesId,
        seriesName: series.seriesName,
      })),
    };
  }
  // TODO add utilities for conversions
  toDto(entity: WorkEntity): Partial<WorkDto> {
    const {
      id,
      type,
      imprintId,
      status,
      doi,
      lccn,
      oclc,
      bibliographyNote,
      generalNote,
      toc,
      edition,
      license,
      copyrightHolder,
      landingPage,
      coverUrl,
      coverCaption,
      publicationDate,
      withdrawnDate,
      imageCount,
      tableCount,
      audioCount,
      videoCount,
      pageCount,
      frontmatterCount,
      backmatterCount,
      firstPage,
      lastPage,
      place,
      reference,
    } = entity;
    const defaultEdition = edition ?? 1;

    const appliedPublicationDate = publicationDate ? convertDateToFormattedDate(publicationDate) : null;
    const appliedWithdrawnDate = withdrawnDate ? convertDateToFormattedDate(withdrawnDate) : null;

    const pageBreakdown = toPageBreakdown(pageCount, frontmatterCount, backmatterCount);

    return {
      workId: id,
      workStatus: status,
      imprintId,
      workType: type,
      edition: isBookChapter(type) ? null : defaultEdition,
      license: emptyToNull(license),
      copyrightHolder: emptyToNull(copyrightHolder),
      doi: emptyToNull(doi),
      lccn: emptyToNull(lccn),
      oclc: emptyToNull(oclc),
      bibliographyNote: emptyToNull(bibliographyNote),
      generalNote: emptyToNull(generalNote),
      toc: emptyToNull(toc),
      landingPage: emptyToNull(landingPage),
      coverUrl: emptyToNull(coverUrl),
      coverCaption: emptyToNull(coverCaption),
      publicationDate: appliedPublicationDate,
      withdrawnDate: appliedWithdrawnDate,
      imageCount: +imageCount > 0 ? +imageCount : null,
      tableCount: +tableCount > 0 ? +tableCount : null,
      audioCount: +audioCount > 0 ? +audioCount : null,
      videoCount: +videoCount > 0 ? +videoCount : null,
      pageCount: +pageCount > 0 ? +pageCount : null,
      firstPage: emptyToNull(firstPage),
      lastPage: emptyToNull(lastPage),
      pageBreakdown,
      place: emptyToNull(place),
      reference: emptyToNull(reference),
    };
  }

  toDtoContribution(entity: WorkContribution): Omit<WorkContributionDto, 'workId'> {
    const { fullName, lastName, id, contributorId, type, isMain, orderNumber, firstName, biographies } = entity;

    return {
      fullName,
      lastName,
      firstName: emptyToNull(firstName),
      contributionId: id && !isDefaultId(id) ? id : undefined,
      contributorId,
      contributionType: type,
      mainContribution: isMain,
      contributionOrdinal: orderNumber,
      biographies: biographies.map((bio) => ({
        biographyId: bio.id,
        canonical: bio.canonical,
        content: bio.content,
        localeCode: bio.localeCode,
        contributionId: bio.contributionId,
      })),
    };
  }
}
