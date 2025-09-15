"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function LiquidationAlert() {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>해산 및 채권신고 공고</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <div className="grid flex-1 gap-4">
            <p>
              당사는 2025년 8월 27일 임시주주총회에서 해산을 결의하였으므로,
              당사에 대하여 채권이 있으신 분은 이 공고게재 익일부터 2개월 이내에
              그 채권액을 당사에 신고하여 주시기 바랍니다. 만약 이 기간내에
              신고가 없으면 청산에서 제외됨을 공고합니다.
            </p>
            <p>
              <time dateTime="2025-08-27">2025년 8월 27일</time>
            </p>
            <div>
              <p className="font-medium">주식회사 소프트리에이아이</p>
              <p className="text-sm">
                서울특별시 강남구 테헤란로70길 12, 402-469 에이호실
              </p>
              <p className="text-sm">청산인 박성준</p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">닫기</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
