import { type AxiosInstance } from "axios";
import { createDaoBannerApi } from "./banner/banner.api";
import { createDaoDiscussionApi } from "./discussion/discussion.api";
import { createDaoLogsApi } from "./dao-logs/logs.api";
import { createDaoMainBoardApi } from "./main-board/main-board.api";
import { createDaoPolicyApi } from "./policy/policy.api";
import { createDaoProposalApi } from "./proposal/proposal.api";
import { createDaoProposalReviewApi } from "./proposal-review/proposal-review.api";
import { createDaoReportApi } from "./report/report.api";
import { createDaoVoiceRoomApi } from "./voice-room/voice-room.api";
import { createDaoVoteApi } from "./vote/vote.api";

const daoModule = (instance: AxiosInstance) => ({
  ...createDaoProposalApi(instance),
  ...createDaoProposalReviewApi(instance),
  ...createDaoVoteApi(instance),
  ...createDaoMainBoardApi(instance),
  ...createDaoDiscussionApi(instance),
  ...createDaoReportApi(instance),
  ...createDaoVoiceRoomApi(instance),
  ...createDaoBannerApi(instance),
  ...createDaoPolicyApi(instance),
  ...createDaoLogsApi(instance),
});

export default daoModule;
