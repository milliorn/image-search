import BaseEnv from "@jest/environment-jsdom-abstract";
import * as jsdom from "jsdom";
import type {
  EnvironmentContext,
  JestEnvironmentConfig,
} from "@jest/environment";

export default class JSDOMEnvironment extends BaseEnv {
  constructor(config: JestEnvironmentConfig, context: EnvironmentContext) {
    super(config, context, jsdom);
  }
}
