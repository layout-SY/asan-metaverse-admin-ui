// import type { USER_STATUS, USER_TYPES } from "~/entities/users/model/user.enum";

export interface ManageUsersTableRow {
  id: number;
  user_id: number;
  user_name: string;
  user_email: string;
  // user_enter_type: USER_TYPES;
  user_nft_wallet_address: boolean;
  // user_status: USER_STATUS;
  user_created_at: string;
}
