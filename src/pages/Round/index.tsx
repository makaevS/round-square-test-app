import { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useRoundQuery } from "../../api/useRoundQuery";
import { Card } from "@mui/material";
import { ScopeProvider } from "bunshi/react";
import { Scope } from "./atoms";
import { Title } from "./Title";
import { InfoActive } from "./InfoActive";
import { InfoCooldown } from "./InfoCooldown";
import { InfoFinished } from "./InfoFinished";
import type { RoundStatus } from "../../types";
import { getRoundStatus } from "../../utils";
import { Goose } from "./Goose";

export default function Round() {
  const navigate = useNavigate();
  const { round = "" } = useParams<{ round: string }>();
  useEffect(() => {
    if (!round) navigate("../rounds");
  }, [round, navigate]);
  const [status, setStatus] = useState<RoundStatus | undefined>(undefined);
  const { data } = useRoundQuery(round, status !== "finished");
  useLayoutEffect(() => {
    if (!data || status === "finished") return;
    const intervalId = setInterval(
      () => setStatus(getRoundStatus(data.round.startTime, data.round.endTime)),
      1000,
    );
    return () => clearInterval(intervalId);
  }, [status, setStatus, data]);
  return (
    <ScopeProvider scope={Scope} uniqueValue>
      <Card
        className="w-xl rounded-3xl border-blue-300 border-2 p-6 flex flex-col gap-6"
        elevation={0}
      >
        <Title status={status} />
        <hr className="border-blue-300 border-t-2 -ml-6 -mr-6" />
        <Goose id={round} status={status} />
        {status === "active" && (
          <InfoActive
            endTime={data?.round.endTime ?? ""}
            score={data?.myStats.score ?? 0}
          />
        )}
        {status === "cooldown" && (
          <InfoCooldown startTime={data?.round.startTime ?? ""} />
        )}
        {status === "finished" && (
          <InfoFinished
            totalScore={data?.round.totalScore ?? 0}
            topUsername={data?.topStats[0]?.user.username ?? "Нет"}
            topScore={data?.topStats[0]?.score ?? 0}
            score={data?.myStats.score ?? 0}
          />
        )}
      </Card>
    </ScopeProvider>
  );
}
