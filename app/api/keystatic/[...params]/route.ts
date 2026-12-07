import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";
import { isKeystaticEnabled } from "@/lib/keystatic-access";

const handlers = makeRouteHandler({ config });

const disabled = () => new Response("Not Found", { status: 404 });

export const GET = isKeystaticEnabled ? handlers.GET : disabled;
export const POST = isKeystaticEnabled ? handlers.POST : disabled;
