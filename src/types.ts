export interface Description {
  htmlBody: string;
}

export interface Record {
  name: string;
  description: Description;
}

export interface FeatureResponse {
  feature: Record;
}

export interface RequirementResponse {
  requirement: Record;
}

export interface IdeaComment {
  id: string;
  body: string;
  createdAt: string;
  user: { name: string; email: string } | null;
}

export interface IdeaTag {
  id: string;
  name: string;
  color: number | null;
  tagType: string | null;
}

export interface IdeaRecord {
  name: string;
  referenceNum: string;
  votes: number;
  numEndorsements: number;
  score: number | null;
  createdAt: string;
  updatedAt: string;
  workflowStatus: { name: string };
  description: { markdownBody: string };
  commentsCount: number;
  portalCommentsCount: number | null;
  comments: IdeaComment[];
  tags: IdeaTag[];
}

export interface IdeaResponse {
  idea: IdeaRecord;
}

export interface PageResponse {
  page: {
    name: string;
    description: Description;
    children: Array<{
      name: string;
      referenceNum: string;
    }>;
    parent?: {
      name: string;
      referenceNum: string;
    };
  };
}

// Regular expressions for validating reference numbers
export const FEATURE_REF_REGEX = /^([A-Z][A-Z0-9]*)-(\d+)$/;
export const REQUIREMENT_REF_REGEX = /^([A-Z][A-Z0-9]*)-(\d+)-(\d+)$/;
export const NOTE_REF_REGEX = /^([A-Z][A-Z0-9]*)-N-(\d+)$/;
export const IDEA_REF_REGEX = /^([A-Z][A-Z0-9]*)-I-(\d+)$/;

export interface SearchNode {
  name: string | null;
  url: string;
  searchableId: string;
  searchableType: string;
}

export interface SearchResponse {
  searchDocuments: {
    nodes: SearchNode[];
    currentPage: number;
    totalCount: number;
    totalPages: number;
    isLastPage: boolean;
  };
}
