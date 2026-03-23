declare namespace API {
  type BaseResponseBoolean_ = {
    code?: number;
    data?: boolean;
    message?: string;
  };

  type BaseResponseInt_ = {
    code?: number;
    data?: number;
    message?: string;
  };

  type BaseResponseListInt_ = {
    code?: number;
    data?: number[];
    message?: string;
  };

  type BaseResponseListQuizVO_ = {
    code?: number;
    data?: QuizVO[];
    message?: string;
  };

  type BaseResponseListQuestionVO_ = {
    code?: number;
    data?: QuestionVO[];
    message?: string;
  };

  type BaseResponseListQuestionCommentVO_ = {
    code?: number;
    data?: QuestionCommentVO[];
    message?: string;
  };

  type BaseResponseLoginUserVO_ = {
    code?: number;
    data?: LoginUserVO;
    message?: string;
  };

  type BaseResponseLong_ = {
    code?: number;
    data?: number;
    message?: string;
  };

  type BaseResponsePagePost_ = {
    code?: number;
    data?: PagePost_;
    message?: string;
  };

  type BaseResponsePagePostVO_ = {
    code?: number;
    data?: PagePostVO_;
    message?: string;
  };

  type BaseResponsePageQuestion_ = {
    code?: number;
    data?: PageQuestion_;
    message?: string;
  };

  type BaseResponsePageQuestionBank_ = {
    code?: number;
    data?: PageQuestionBank_;
    message?: string;
  };

  type BaseResponsePageQuestionBankQuestion_ = {
    code?: number;
    data?: PageQuestionBankQuestion_;
    message?: string;
  };

  type BaseResponsePageQuestionBankQuestionVO_ = {
    code?: number;
    data?: PageQuestionBankQuestionVO_;
    message?: string;
  };

  type BaseResponsePageQuestionBankVO_ = {
    code?: number;
    data?: PageQuestionBankVO_;
    message?: string;
  };

  type BaseResponsePageQuestionMarkVO_ = {
    code?: number;
    data?: PageQuestionMarkVO_;
    message?: string;
  };

  type BaseResponsePageQuestionVO_ = {
    code?: number;
    data?: PageQuestionVO_;
    message?: string;
  };

  type BaseResponsePageUser_ = {
    code?: number;
    data?: PageUser_;
    message?: string;
  };

  type BaseResponsePageUserVO_ = {
    code?: number;
    data?: PageUserVO_;
    message?: string;
  };

  type BaseResponsePostVO_ = {
    code?: number;
    data?: PostVO;
    message?: string;
  };

  type BaseResponseQuestionBankQuestionVO_ = {
    code?: number;
    data?: QuestionBankQuestionVO;
    message?: string;
  };

  type BaseResponseQuestionBankVO_ = {
    code?: number;
    data?: QuestionBankVO;
    message?: string;
  };

  type BaseResponseQuestionMarkVO_ = {
    code?: number;
    data?: QuestionMarkVO;
    message?: string;
  };

  type BaseResponseQuestionVO_ = {
    code?: number;
    data?: QuestionVO;
    message?: string;
  };

  type BaseResponseQuizVO_ = {
    code?: number;
    data?: QuizVO;
    message?: string;
  };

  type BaseResponseString_ = {
    code?: number;
    data?: string;
    message?: string;
  };

  type BaseResponseUser_ = {
    code?: number;
    data?: User;
    message?: string;
  };

  type BaseResponseUserVO_ = {
    code?: number;
    data?: UserVO;
    message?: string;
  };

  type checkUsingGETParams = {
    /** echostr */
    echostr?: string;
    /** nonce */
    nonce?: string;
    /** signature */
    signature?: string;
    /** timestamp */
    timestamp?: string;
  };

  type deleteQuestionMarkUsingPOSTParams = {
    /** questionId */
    questionId?: number;
  };

  type DeleteRequest = {
    id?: number;
  };

  type doLoginUsingDELETEParams = {
    /** password */
    password?: string;
    /** username */
    username?: string;
  };

  type doLoginUsingGETParams = {
    /** password */
    password?: string;
    /** username */
    username?: string;
  };

  type doLoginUsingPATCHParams = {
    /** password */
    password?: string;
    /** username */
    username?: string;
  };

  type doLoginUsingPOSTParams = {
    /** password */
    password?: string;
    /** username */
    username?: string;
  };

  type doLoginUsingPUTParams = {
    /** password */
    password?: string;
    /** username */
    username?: string;
  };

  type getPostVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getQuestionBankQuestionVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getQuestionBankVOByIdUsingGETParams = {
    current?: number;
    description?: string;
    id?: number;
    needQueryQuestionList?: boolean;
    notId?: number;
    pageSize?: number;
    picture?: string;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    title?: string;
    userId?: number;
  };

  type getQuestionMarkUsingGETParams = {
    /** questionId */
    questionId?: number;
  };

  type getQuestionVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getQuizListByQuestionIdUsingGETParams = {
    /** questionId */
    questionId: number;
  };

  type getUserByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserSignInRecordUsingGETParams = {
    /** year */
    year?: number;
  };

  type getUserVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type LoginUserVO = {
    createTime?: string;
    id?: number;
    updateTime?: string;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type OrderItem = {
    asc?: boolean;
    column?: string;
  };

  type PagePost_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Post[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePostVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: PostVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestion_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Question[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBank_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBank[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankQuestion_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankQuestion[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankQuestionVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankQuestionVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionMarkVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionMarkVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUser_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: User[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type Post = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    id?: number;
    isDelete?: number;
    tags?: string;
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    userId?: number;
  };

  type PostAddRequest = {
    content?: string;
    tags?: string[];
    title?: string;
  };

  type PostEditRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostFavourAddRequest = {
    postId?: number;
  };

  type PostFavourQueryRequest = {
    current?: number;
    pageSize?: number;
    postQueryRequest?: PostQueryRequest;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type PostQueryRequest = {
    content?: string;
    current?: number;
    favourUserId?: number;
    id?: number;
    notId?: number;
    orTags?: string[];
    pageSize?: number;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    tags?: string[];
    title?: string;
    userId?: number;
  };

  type PostThumbAddRequest = {
    postId?: number;
  };

  type PostUpdateRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostVO = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    hasFavour?: boolean;
    hasThumb?: boolean;
    id?: number;
    tagList?: string[];
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type Question = {
    answer?: string;
    content?: string;
    createTime?: string;
    difficulty?: string;
    editTime?: string;
    id?: number;
    isDelete?: number;
    tags?: string;
    title?: string;
    updateTime?: string;
    userId?: number;
    questionBankIds?: number[];
  };

  type QuestionAddRequest = {
    answer?: string;
    content?: string;
    difficulty?: string;
    isVip?: number;
    tags?: string[];
    title?: string;
    questionBankIds?: number[];
  };

  type QuestionBank = {
    createTime?: string;
    description?: string;
    editTime?: string;
    id?: number;
    isDelete?: number;
    picture?: string;
    title?: string;
    updateTime?: string;
    userId?: number;
  };

  type QuestionBankAddRequest = {
    description?: string;
    picture?: string;
    title?: string;
  };

  type QuestionBankEditRequest = {
    description?: string;
    id?: number;
    picture?: string;
    title?: string;
  };

  type QuestionBankQueryRequest = {
    current?: number;
    description?: string;
    id?: number;
    needQueryQuestionList?: boolean;
    notId?: number;
    pageSize?: number;
    picture?: string;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    title?: string;
    userId?: number;
  };

  type QuestionBankQuestion = {
    createTime?: string;
    id?: number;
    questionBankId?: number;
    questionId?: number;
    updateTime?: string;
    userId?: number;
  };

  type QuestionBankQuestionAddRequest = {
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionBatchAddRequest = {
    questionBankId?: number;
    questionIdList?: number[];
  };

  type QuestionBankQuestionBatchRemoveRequest = {
    questionBankId?: number;
    questionIdList?: number[];
  };

  type QuestionBankQuestionQueryRequest = {
    current?: number;
    id?: number;
    notId?: number;
    pageSize?: number;
    questionBankId?: number;
    questionId?: number;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type QuestionBankQuestionRemoveRequest = {
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionUpdateRequest = {
    id?: number;
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionVO = {
    createTime?: string;
    id?: number;
    questionBankId?: number;
    questionId?: number;
    tagList?: string[];
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type QuestionBankUpdateRequest = {
    description?: string;
    id?: number;
    picture?: string;
    title?: string;
  };

  type QuestionBankVO = {
    createTime?: string;
    description?: string;
    id?: number;
    picture?: string;
    questionPage?: PageQuestionVO_;
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type QuestionBatchDeleteRequest = {
    questionIdList?: number[];
  };

  type QuestionEditRequest = {
    answer?: string;
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type QuestionMarkAddRequest = {
    markType?: string;
    questionId?: number;
  };

  type QuestionMarkQueryRequest = {
    current?: number;
    id?: number;
    markType?: string;
    pageSize?: number;
    questionId?: number;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type QuestionMarkVO = {
    createTime?: string;
    id?: number;
    markType?: string;
    questionId?: number;
    userId?: number;
  };

  type QuestionQueryRequest = {
    answer?: string;
    content?: string;
    current?: number;
    difficulty?: string;
    id?: number;
    markType?: string;
    notId?: number;
    pageSize?: number;
    questionBankId?: number;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    tags?: string[];
    title?: string;
    userId?: number;
  };

  type QuestionUpdateRequest = {
    answer?: string;
    content?: string;
    difficulty?: string;
    id?: number;
    isVip?: number;
    tags?: string[];
    title?: string;
    questionBankIds?: number[];
  };

  type QuestionVO = {
    answer?: string;
    content?: string;
    createTime?: string;
    difficulty?: string;
    id?: number;
    isFavorited?: boolean;
    isVip?: number;
    markType?: string;
    tagList?: string[];
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
    viewCount?: number;
    questionBankIds?: number[];
  };

  type QuestionFavoriteVO = {
    id?: number;
    questionId?: number;
    userId?: number;
    createTime?: string;
    question?: QuestionVO;
  };

  type QuestionCommentVO = {
    id?: number;
    questionId?: number;
    questionTitle?: string;
    user?: UserVO;
    content?: string;
    parentId?: number;
    likeCount?: number;
    collectCount?: number;
    replyCount?: number;
    isLiked?: boolean;
    isCollected?: boolean;
    createTime?: string;
    updateTime?: string;
    children?: QuestionCommentVO[];
  };

  type CommentAddRequest = {
    questionId?: number;
    content?: string;
    parentId?: number;
  };

  type CommentQueryRequest = {
    current?: number;
    pageSize?: number;
    questionId?: number;
    userId?: number;
    parentId?: number;
    sortField?: string;
    sortOrder?: string;
  };

  type BaseResponsePageQuestionCommentVO_ = {
    code?: number;
    data?: PageQuestionCommentVO_;
    message?: string;
  };

  type PageQuestionCommentVO_ = {
    records?: QuestionCommentVO[];
    total?: number;
    size?: number;
    current?: number;
    pages?: number;
  };

  type QuizAnswerRequest = {
    answerTime?: number;
    quizId?: number;
    userAnswer?: number;
  };

  type QuizVO = {
    correctAnswer?: number;
    createTime?: string;
    difficulty?: string;
    explanation?: string;
    id?: number;
    options?: string[];
    questionId?: number;
    title?: string;
  };

  type uploadFileUsingPOSTParams = {
    biz?: string;
  };

  type User = {
    createTime?: string;
    editTime?: string;
    id?: number;
    isDelete?: number;
    mpOpenId?: string;
    unionId?: string;
    updateTime?: string;
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userPassword?: string;
    userProfile?: string;
    userRole?: string;
    vipExpireTime?: string;
    vipNo?: string;
    vipRedeemCode?: string;
  };

  type UserAddRequest = {
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userRole?: string;
  };

  type userLoginByWxOpenUsingGETParams = {
    /** code */
    code: string;
  };

  type UserLoginRequest = {
    userAccount?: string;
    userPassword?: string;
  };

  type UserQueryRequest = {
    current?: number;
    id?: number;
    mpOpenId?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    unionId?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserRegisterRequest = {
    checkPassword?: string;
    userAccount?: string;
    userPassword?: string;
  };

  type UserUpdateMyRequest = {
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    github?: string;
    gitee?: string;
  };

  type UserUpdateRequest = {
    id?: number;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
    userPassword?: string;
  };

  type UserVO = {
    createTime?: string;
    id?: number;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
    vipExpireTime?: string;
    vipNo?: string;
    github?: string;
    gitee?: string;
  };

  // 用户最近练习记录相关类型定义
  type UserRecentPracticeAddRequest = {
    questionId?: number;
    userId?: number;
  };

  type UserRecentPracticeQueryRequest = {
    current?: number;
    pageSize?: number;
    userId?: number;
    questionId?: number;
  };

  type UserRecentPractice = {
    id?: number;
    userId?: number;
    questionId?: number;
    viewTime?: string;
    createTime?: string;
    updateTime?: string;
    isDelete?: number;
  };

  type UserRecentPracticeVO = {
    id?: number;
    userId?: number;
    questionId?: number;
    viewTime?: string;
    createTime?: string;
    updateTime?: string;
    question?: QuestionVO;
    user?: UserVO;
  };

  type BaseResponsePageUserRecentPracticeVO_ = {
    code?: number;
    data?: PageUserRecentPracticeVO_;
    message?: string;
  };

  type PageUserRecentPracticeVO_ = {
    current?: number;
    pageSize?: number;
    records?: UserRecentPracticeVO[];
    total?: number;
  };

  // 用户学习统计相关类型定义
  type UserStudyStatsVO = {
    totalQuestions?: number;
    masteredQuestions?: number;
    laterQuestions?: number;
    notMasteredQuestions?: number;
  };

  type BaseResponseUserStudyStatsVO_ = {
    code?: number;
    data?: UserStudyStatsVO;
    message?: string;
  };

  // 用户每日活动相关类型定义
type DailyActivityVO = {
  date?: string;
  count?: number;
};

type QuestionRecommendationVO = {
  questionId?: number;
  title?: string;
  content?: string;
  tags?: string;
  difficulty?: string;
  isVip?: number;
  viewCount?: number;
  score?: number;
  reason?: string;
  algorithm?: string;
  createTime?: string;
};

  type BaseResponseDailyActivityVO_ = {
    code?: number;
    data?: DailyActivityVO[];
    message?: string;
  };

  type MockInterviewChatRequest = {
    id?: number;
    message?: string;
  };

  type BaseResponseMockInterview_ = {
    code?: number;
    data?: MockInterview;
    message?: string;
  };

  type MockInterview = {
    id?: number;
    userId?: number;
    jobPosition?: string;
    workExperience?: string;
    resumeUrl?: string;
    resumeContent?: string;
    messages?: string;
    result?: string;
    status?: number;
    /** 面试类型：position-按岗位，bank-按题库 */
    interviewType?: string;
    /** 题库名称（按题库面试时使用） */
    questionBank?: string;
    createTime?: string;
    updateTime?: string;
  };

  type BaseResponsePageMockInterview_ = {
    code?: number;
    data?: PageMockInterview_;
    message?: string;
  };

  type PageMockInterview_ = {
    current?: number;
    pageSize?: number;
    records?: MockInterview[];
    total?: number;
  };

  type ApiConfig = {
    id?: number;
    name?: string;
    url?: string;
    apiKey?: string;
    model?: string;
    maxTokens?: number;
    temperature?: number;
    status?: number;
    totalUsage?: number;
    totalTokens?: number;
    createTime?: string;
    updateTime?: string;
    isDelete?: number;
  };

  type ApiConfigAddRequest = {
    name?: string;
    url?: string;
    apiKey?: string;
    model?: string;
    maxTokens?: number;
    temperature?: number;
    status?: number;
  };

  type ApiConfigUpdateRequest = {
    id?: number;
    name?: string;
    url?: string;
    apiKey?: string;
    model?: string;
    maxTokens?: number;
    temperature?: number;
    status?: number;
  };

  type ApiConfigQueryRequest = {
    current?: number;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    id?: number;
    name?: string;
    model?: string;
    status?: number;
  };

  type BaseResponseApiConfig_ = {
    code?: number;
    data?: ApiConfig;
    message?: string;
  };

  type BaseResponsePageApiConfig_ = {
    code?: number;
    data?: PageApiConfig_;
    message?: string;
  };

  type PageApiConfig_ = {
    current?: number;
    pages?: number;
    records?: ApiConfig[];
    size?: number;
    total?: number;
  };

  type ApiStatsVO = {
    totalCalls?: number;
    totalTokens?: number;
    activeConfigs?: number;
    totalConfigs?: number;
    avgResponseTime?: number;
    successRate?: number;
    /** 调用次数日环比变化（百分比） */
    callsChangeRate?: number;
    /** Token消耗日环比变化（百分比） */
    tokensChangeRate?: number;
    modelUsageList?: ModelUsageVO[];
    dailyStatsList?: DailyStatsVO[];
    configRankList?: ConfigRankVO[];
  };

  type ModelUsageVO = {
    modelName?: string;
    usageCount?: number;
    percentage?: number;
  };

  type DailyStatsVO = {
    date?: string;
    calls?: number;
    tokens?: number;
  };

  type ConfigRankVO = {
    configName?: string;
    model?: string;
    totalUsage?: number;
    totalTokens?: number;
    status?: number;
  };

  type BaseResponseApiStatsVO_ = {
    code?: number;
    data?: ApiStatsVO;
    message?: string;
  };

  type BaseResponseApiConfigVO_ = {
    code?: number;
    data?: ApiConfigVO;
    message?: string;
  };
}
