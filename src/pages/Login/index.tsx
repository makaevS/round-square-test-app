import { Username } from "./Username";
import { Form } from "./Form";
import { ScopeProvider } from "bunshi/react";
import { Scope } from "./atoms";
import { Password } from "./Password";
import { Submit } from "./Submit";
import { Card, Typography } from "@mui/material";

export default function Login() {
  return (
    <ScopeProvider scope={Scope} uniqueValue>
      <Card
        className="w-xl rounded-3xl border-blue-300 border-2 p-6"
        elevation={0}
      >
        <Form>
          <Typography variant="h5">Войти</Typography>
          <Username />
          <Password />
          <Submit />
        </Form>
      </Card>
    </ScopeProvider>
  );
}
