// 도메인 종속 table row 타입은 각 entity로 이동했다.
//   dao  → ~/entities/dao/model/table-rows
//   user → ~/entities/users/model/table-rows
// shared/ui/table 은 도메인-무지 공용 타입만 노출한다.
export type * from "./sharedTableTypes";
