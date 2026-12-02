'use client';

import { useEffect, useRef, useState } from 'react';

import { Direction, WorkField } from '@/gql/graphql';

import { trackEvent } from '../analytics';
import { normalizePath } from '../analytics/normalizePath';
import { appConfig } from '../config';
import useDebouncedValue from './useDebouncedValue';

type UseEntityListProps = Partial<{
  initialActivePage: number;
  initialDirection: Direction;
  initialOrderBy: WorkField;
  initialSearchValue: string;
}>;

const limit = appConfig.data.itemsPerRequestLimit;

const useEntityList = (props: UseEntityListProps) => {
  const {
    initialActivePage = 1,
    initialDirection = Direction.Asc,
    initialOrderBy = WorkField.UpdatedAt,
    initialSearchValue = '',
  } = props;

  const [activePage, setActivePage] = useState(initialActivePage);
  const [direction, setDirection] = useState(initialDirection);
  const [orderBy, setOrderBy] = useState(initialOrderBy);
  const [searchValue, setSearchValue] = useState(initialSearchValue);

  const debouncedValue = useDebouncedValue(searchValue, appConfig.fieldsDebounceDelay);

  // A search is counted, never its text: the event only says which list was searched.
  const lastTrackedSearch = useRef(initialSearchValue);

  useEffect(() => {
    if (debouncedValue === lastTrackedSearch.current) return;

    lastTrackedSearch.current = debouncedValue;

    if (debouncedValue !== '') {
      trackEvent('Search', 'list_search', normalizePath(window.location.pathname));
    }
  }, [debouncedValue]);

  const offset = (activePage - 1) * limit;

  return {
    activePage,
    direction,
    orderBy,
    searchValue,
    debouncedValue,
    offset,
    limit,
    changePage: setActivePage,
    changeDirection: setDirection,
    changeOrderBy: setOrderBy,
    changeSearchValue: setSearchValue,
  };
};

export default useEntityList;
