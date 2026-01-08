const ACTIVITY_GRAPH_SIZE = 260;
const ACTIVITY_GRAPH_CENTER = ACTIVITY_GRAPH_SIZE / 2;
const ACTIVITY_GRAPH_MAX_RADIUS = 90;
export const commonConstants = {
    GITHUB_USERNAME: "shreeramk",
    ACTIVITY_GRAPH_SIZE,
    ACTIVITY_GRAPH_CENTER,
    ACTIVITY_GRAPH_MAX_RADIUS
}

export const fetchLastYears = (count = 10) => {
    let years = []
    let currentYear = new Date().getFullYear();
    [...Array(count)].map((_, i) => (
        years.push(currentYear - Number(i))
    ))
    return years;
}

export const mockActivityData = {
    commits: 67,
    pullRequests: 27,
    issues: 6,
    codeReviews: 6
}

export const mockContributionActivityTimeline = [
    {
        "month": "December 2020",
        "range": "Dec 1 - Dec 31",
        "description": "357 contributions in private repositories",
    }
]

export const footerLinks = [
    "Terms",
    "Privacy",
    "Security",
    "Status",
    "Community",
    "Docs",
    "Contact",
    "Manage cookies",
    "Do not share my personal information",
]