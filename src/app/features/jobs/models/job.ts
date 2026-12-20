export interface Job {
    id: number,
    title: string,
    company: string,
    stack: string[],
    remote: boolean,
    status: "open" | "closed"
}