import React from "react";
import MemberItem, { Member } from "./MemberItem";

type Props = React.PropsWithChildren<{ members: Member[] }>;

export default function AboutMemberList(props: Props) {
  return (
    <div className="my-10">
      <div className="app-container flex flex-col gap-16 md:gap-20">
        <h3 className="text-headline4 font-extrabold md:text-headline3">Softly.AI 구성원</h3>
        <div className="grid items-center justify-center gap-20 md:grid-cols-3 md:px-24">
          {props.members.map((member) => (
            <MemberItem key={member.name} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
