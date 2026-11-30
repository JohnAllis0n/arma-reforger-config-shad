"use client";

import { Route, Routes } from "@/types/Routes";
import { NavigatorProps } from "../../props/NavigatorProps";
import { Tabs, TabsList, TabsTrigger } from "../tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { Button } from "../button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Navigator = (props: NavigatorProps) => {
  const index = Routes.indexOf(props.current);
  const previous = index > 0 ? Routes[index - 1] : undefined;
  const next = index < Routes.length - 1 ? Routes[index + 1] : undefined;

  return (
    <nav aria-label="Config sections" className="pb-6">
      {/* Desktop: every section visible as a tab */}
      <Tabs
        value={props.current}
        onValueChange={(v) => props.setCurrent(v as Route)}
        className="hidden md:flex"
      >
        <TabsList className="h-auto w-full flex-wrap">
          {Routes.map((route) => (
            <TabsTrigger key={route} value={route} className="cursor-pointer">
              {route}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Mobile: section picker with previous / next */}
      <div className="flex items-center gap-2 md:hidden">
        <Button
          variant="outline"
          size="icon"
          disabled={!previous}
          onClick={() => previous && props.setCurrent(previous)}
          aria-label={previous ? `Previous: ${previous}` : "Previous"}
        >
          <ChevronLeft />
        </Button>
        <Select
          value={props.current}
          onValueChange={(v) => props.setCurrent(v as Route)}
        >
          <SelectTrigger className="flex-1" aria-label="Config section">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Routes.map((route, i) => (
              <SelectItem key={route} value={route}>
                {`${i + 1}. ${route}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          disabled={!next}
          onClick={() => next && props.setCurrent(next)}
          aria-label={next ? `Next: ${next}` : "Next"}
        >
          <ChevronRight />
        </Button>
      </div>
    </nav>
  );
};
