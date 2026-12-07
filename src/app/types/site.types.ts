export interface Site {
    id: number,
    name: string,
    description: string,
}

export interface SiteResponse {
    success: boolean,
    data: Site,
    code?: string,
    message?: string
}