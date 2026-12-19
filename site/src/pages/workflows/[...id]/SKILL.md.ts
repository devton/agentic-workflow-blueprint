// The contract exactly as it is in the repo, for agents and for copying.
import { contracts } from "../../../data/workflows";

export function getStaticPaths() {
  return contracts().map((w) => ({ params: { id: w.id }, props: { raw: w.raw } }));
}

export const GET = ({ props }: { props: { raw: string } }) =>
  new Response(props.raw, { headers: { "content-type": "text/markdown; charset=utf-8" } });
