import type { Messages } from "./en";

const zh = {
  description: "Romeo Ahmed 的文章与短记。写编程和数学，也记日常。部分文章有中英文两个版本。",
  writing: "文章",
  notes: "短记",
  about: "关于",
  home: "首页",
  editionHome: "中文首页",
  skip: "跳到正文",
  navigation: "主导航",
  theme: "外观",
  light: "浅色",
  dark: "深色",
  system: "跟随系统",
  latest: "最新文章",
  earlier: "往期文章",
  read: "阅读文章",
  sample: "示例",
  contents: "目录",
  search: "搜索",
  searchHint: "搜索中文文章和短记",
  searchLoading: "正在加载搜索…",
  searchClose: "关闭搜索",
  searchError: "搜索暂不可用，请刷新后重试。",
  topics: "主题",
  allWriting: "全部文章",
  related: "继续阅读",
  textLicense: "文字",
  codeLicense: "代码示例",
  codeCopy: "复制代码",
  codeCopied: "已复制",
  codeTerminal: "终端",
  footnotes: "注释",
  footnoteBack: "返回正文",
  unavailable: "这篇文章暂无英文版。",
  otherArchive: "浏览英文文章",
  aboutBody: "我在这里写编程和数学，偶尔也记些日常。",
  aboutDetail:
    "有的想法值得写成一篇长文，有的几句话就够了。我用中文和英文写作，部分文章有两个版本。",
  feed: "用 RSS 订阅",
  updated: "更新于",
  empty: "暂时还没有内容。",
  top: "回到顶部",
  notFoundTitle: "没找到这一页",
  tags: {
    design: "设计",
    web: "网页",
    mathematics: "数学",
    interaction: "交互",
    engineering: "编程",
  },
} satisfies Messages;

const count = "与「[SEARCH_TERM]」相关的结果有 [COUNT] 条";

export const searchMessages = {
  searching: "正在搜索「[SEARCH_TERM]」…",
  zero_results: "没有找到与「[SEARCH_TERM]」相关的内容",
  one_result: count,
  many_results: count,
  error_search: zh.searchError,
};

export default zh;
