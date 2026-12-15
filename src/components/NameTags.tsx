import { MEMBERS } from "@/data/site";

export function NameTags() {
  return <div className="name-tags" aria-label="The seven friends">{MEMBERS.map((name) => <span className="name-tag" key={name}>{name}</span>)}</div>;
}
