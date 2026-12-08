import { useState } from "react";
import { ThemedView } from "@/components/themed-view";

const LoginScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <ThemedView>
      <label htmlFor="username">Username</label>
      <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
      <label htmlFor="password">Password</label>
      <input type="text" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {/* <button onClick>Log In</button> */}
    </ThemedView>
  );
};

export default LoginScreen;
