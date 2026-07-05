import "./select-users.css";

import { useEffect, useMemo, useState } from "react";

import useApi from "~/shared/lib/hooks/use-api";
import { usersApi } from "~/entities/users/api";
import { type PaginationDto } from "~/shared/api/common/dto";
import { type GetUserListDto, type GetUsersResponseDto } from "~/entities/users/api/users.dto";

import { useDialog } from "~/shared/ui/dialog";
import useLanguage from "~/shared/lib/hooks/use-language";

// import usePubSub from "~/shared/lib/pub-sub";
// import { PubSubEvents } from "~/shared/lib/pub-sub/events";

// import { CustomException } from "~/shared/lib/exceptions/custom.exception";

// import { throttle } from "~/shared/lib/utils/performance.util";

import Loading from "~/shared/ui/loading";
import Popup from "~/shared/ui/popup";
import Pagination from "~/shared/ui/pagination/pagination";
import Button from "~/shared/ui/button/button";
import NoResults from "~/shared/ui/no-results/no-results";
import Dropdown from "~/shared/ui/dropdown/dropdown";
import TextInput from "~/shared/ui/text-input/text-input";
import IconButton from "~/shared/ui/icon-button/icon-button";
import searchIcon from "~/shared/assets/icons/search.icon";

const enum FILTER_TYPES {
  BY,
  PAGE,
  // SIZE,
}

const enum SEARCH_BY_TYPES {
  USER_ID = "USER_ID",
  USER_MAIN_CHARACTER_NAME = "USER_MAIN_CHARACTER_NAME",
  USER_EMAIL = "USER_EMAIL",
}

const _initSearchState: GetUserListDto = {
  page: 1,
  size: 10,
  withDeleted: false,
};

const _initPaginationState = {
  page: 1,
  pageCount: 1,
  itemCount: 0,
};

const SelectUsersPopup = () => {
  const { execute } = useApi();
  const Dialog = useDialog();
  const { mui } = useLanguage();
  // const { pubsub } = usePubSub();

  const [callback, setCallback] = useState<((userIds: number[], users: Map<number, GetUsersResponseDto | null>) => void) | null>(null);

  const _searchByItems = useMemo(
    () => [
      { label: mui["_all"], value: undefined },
      { label: mui["_user_id"], value: SEARCH_BY_TYPES.USER_ID },
      { label: mui["_user_main_character_name"], value: SEARCH_BY_TYPES.USER_MAIN_CHARACTER_NAME },
      { label: mui["_user_email"], value: SEARCH_BY_TYPES.USER_EMAIL },
    ],
    [mui],
  );

  const [initSelectedData, setInitSelectedData] = useState<Set<number>>(new Set());
  const [selectedData, setSelectedData] = useState<Map<number, GetUsersResponseDto | null>>(new Map());

  const [searchState, setSearchState] = useState<GetUserListDto>(_initSearchState);

  const [fetchedData, setFetchedData] = useState<GetUsersResponseDto[]>([]);
  const [fetchedPagination, setFetchedPagination] = useState<PaginationDto>({
    page: 1,
    pageCount: 1,
    itemCount: 0,
  });

  const [requestSearch, setRequestSearch] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isDirty = useMemo(() => {
    const initialKeys = Array.from(initSelectedData);
    const currentKeys = Array.from(selectedData.keys());

    const isEqual = initialKeys.length === currentKeys.length && initialKeys.every((key) => selectedData.has(key));

    return !isEqual;
  }, [initSelectedData, selectedData]);

  // useEffect(() => {
  //   if (!requestSearch) return;

  //   throttle(requestGetUsers, 100)();
  //   setRequestSearch(false);
  // }, [requestSearch]);

  // useEffect(() => {
  //   const newMap = new Map(selectedData);
  //   fetchedData.forEach((x: GetUsersResponseDto) => {
  //     if (newMap.has(x.id)) {
  //       newMap.set(x.id, x);
  //     }
  //   });
  //   setSelectedData(newMap);
  // }, [fetchedData]);

  // const _handleOpen = (event: PubSubEvents["open-select-users-popup"]) => {
  //   const { userIds, callback } = event;
  //   if (!userIds || !callback) {
  //     throw new CustomException({
  //       message: "Missing required event object",
  //     });
  //   }

  //   setCallback(() => callback);
  //   setInitSelectedData(new Set(userIds));
  //   setSelectedData(new Map(userIds.map((id) => [id, null])));
  //   setRequestSearch(true);
  //   setIsOpen(true);
  // };

  const _handleClose = () => {
    setCallback(null);
    setInitSelectedData(new Set());
    setSelectedData(new Map());
    setSearchState(_initSearchState);
    setFetchedData([]);
    setFetchedPagination(_initPaginationState);
    setRequestSearch(false);
    setIsOpen(false);
  };

  // useEffect(() => {
  //   const unsubscribe = pubsub.subscribe("open-select-users-popup", _handleOpen);
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  const handleFilter = (type: FILTER_TYPES, index: number) => {
    const state = { ...searchState };
    if (type === FILTER_TYPES.BY) {
      const value = _searchByItems[index]?.value;
      state.by = value;
      state.keyword = undefined;
      state.page = 1;
    } else if (type === FILTER_TYPES.PAGE) {
      state.page = index;
    }

    setSearchState(state);
    if (![FILTER_TYPES.BY].includes(type)) {
      setRequestSearch(true);
    }
  };

  // TODO
  const handleSelect = (user: any) => {
    const _map = new Map(selectedData);

    if (_map.has(user.id)) {
      _map.delete(user.id);
    } else {
      _map.set(user.id, user);
    }

    setSelectedData(_map);
  };

  const requestGetUsers = async () => {
    try {
      setIsLoading(true);
      await execute(() => usersApi.getUsers(searchState), {
        onSuccess: (data: any) => {
          setFetchedData(data.content);
          setFetchedPagination(data.pagination);
        },
      });
    } catch {
      //
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isDirty) return;

    try {
      callback?.([...selectedData.keys()], selectedData);
      _handleClose();
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof Error) {
        Dialog.alert({ content: <p>{err.message}</p> });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;

    setRequestSearch(true);
  };

  return (
    <Popup id="select-users-popup" open={isOpen} close={_handleClose}>
      {isLoading && <Loading />}
      <div className="custom-popup-content">
        <h1>{mui["_select_users"]}</h1>

        <hr />

        <form className="flex gap-1" onSubmit={handleSearch}>
          <div className="item-container" data-size="1">
            <Dropdown
              type={FILTER_TYPES.BY}
              index={_searchByItems.findIndex((x) => x.value === searchState.by)}
              items={_searchByItems}
              onSelect={handleFilter}
            ></Dropdown>
          </div>
          <div className="flex-1">
            <TextInput
              name="keyword"
              placeholder=""
              value={searchState.keyword || ""}
              autoComplete="off"
              aria-label="Keyword"
              // className={}
              // onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
              //   if (isLoading) return;
              //   if (searchState.by === SEARCH_BY_TYPES.USER_ID) {
              //     const val = e.target.value.replace(/[^0-9]/g, "");
              //     setSearchState((prev) => ({ ...prev, keyword: val }));
              //   } else {
              //     setSearchState((prev) => ({ ...prev, keyword: e.target.value }));
              //   }
              // }}
              onClear={() => setSearchState((prev) => ({ ...prev, keyword: "" }))}
            />
          </div>

          <IconButton type="submit" className="primary">
            {searchIcon}
          </IconButton>
        </form>

        <ul className="grid-table user-list">
          <li className="grid-table-header">
            <div className="col-user-id">
              <span className="ellipsis">{mui["_user_id"]}</span>
            </div>
            <div className="col-user-main-character-name">
              <span className="ellipsis">{mui["_user_main_character_name"]}</span>
            </div>
            <div className="col-user-email">
              <span className="ellipsis">{mui["_user_email"]}</span>
            </div>
          </li>
          {fetchedData?.map((x, i: number) => (
            <li key={i} className="grid-table-row cursor-pointer" data-selected={selectedData.has(x.id)} onClick={() => handleSelect(x)}>
              <div className="col-user-id">
                <span className="ellipsis">{x.id}</span>
              </div>
              <div className="col-user-main-character-name">
                <span className="ellipsis">{x.mainCharacterName}</span>
              </div>
              <div className="col-user-email">
                <span className="ellipsis">{x.email}</span>
              </div>
            </li>
          ))}
        </ul>

        {fetchedData.length === 0 && <NoResults />}

        <Pagination page={fetchedPagination.page} pageCount={fetchedPagination.pageCount} handler={(page: number) => handleFilter(FILTER_TYPES.PAGE, page)} />

        <hr />

        <form className="popup-actions" onSubmit={handleSubmit}>
          <div className="item-container" data-size="1">
            <Button type="button" className="outline" title="Cancel" onClick={_handleClose}>
              <span className="ellipsis">{mui["_cancel"]}</span>
            </Button>
          </div>
          <div className="item-container" data-size="1">
            <Button type="submit" className="primary" title="Confirm" disabled={!isDirty}>
              <span className="ellipsis">{mui["_select"]}</span>
            </Button>
          </div>
        </form>
      </div>
    </Popup>
  );
};

export default SelectUsersPopup;
