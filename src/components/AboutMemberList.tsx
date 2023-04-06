import React from "react";
import MemberItem, { Member } from "./MemberItem";

type Props = React.PropsWithChildren<{ members: Member[] }>;

export default function AboutMemberList(props: Props) {
  return (
    <div>
      <div className="app-container flex flex-col gap-20">
        <h3 className="text-headline4 font-extrabold bp:text-headline3">Who we are</h3>
        <div className="grid items-center justify-center gap-20 bp:grid-cols-3 bp:px-24">
          {props.members.map((member) => (
            <MemberItem key={member.name} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
