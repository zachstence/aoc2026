export type ButtonExec = (current: number) => number;

export type Button = {
  str: string;
  exec: ButtonExec;
} & (
  | {
      type: "append";
      args: {
        a: number;
      };
    }
  | {
      type: "multiply";
      args: {
        a: number;
      };
    }
  | {
      type: "divide";
      args: {
        a: number;
      };
    }
  | {
      type: "replace";
      args: {
        a: number;
        b: number;
      };
    }
  | {
      type: "octal";
    }
  | {
      type: "backspace";
    }
);

const appendFactory =
  (a: number): ButtonExec =>
  (current: number) =>
    current === 0 ? a : current * 10 + a;

const multiplyFactory =
  (a: number): ButtonExec =>
  (current: number) =>
    current * a;

const divideFactory =
  (a: number): ButtonExec =>
  (current: number) =>
    Math.floor(current / a);

const replaceFactory =
  (a: number, b: number): ButtonExec =>
  (current: number) =>
    parseInt(current.toFixed(0).replaceAll(a.toFixed(0), b.toFixed(0)));

const octalFactory = (): ButtonExec => (current: number) =>
  parseInt(current.toString(8));

const backspaceFactory = (): ButtonExec => (current: number) => {
  return Math.floor(current / 10);
};

export const parseButton = (str: string): Button => {
  const end = str.length - 1;
  if (str === "[bksp]") {
    // console.log("parsed backspace", str);
    return {
      str,
      type: "backspace",
      exec: backspaceFactory(),
    };
  }
  if (str === "[oct]") {
    // console.log("parsed octal", str);
    return {
      str,
      type: "octal",
      exec: octalFactory(),
    };
  }
  if (str[1] === "*") {
    const a = parseInt(str.substring(2, end));
    // console.log("parsed multiply", { str, a });
    return {
      str,
      type: "multiply",
      args: { a },
      exec: multiplyFactory(a),
    };
  }
  if (str[1] === "/") {
    const a = parseInt(str.substring(2, end));
    // console.log("parsed divide", { str, a });
    return {
      str,
      type: "divide",
      args: { a },
      exec: divideFactory(a),
    };
  }
  if (str[2] === "-" && str[3] === ">") {
    const dashIndex = str.indexOf("-");
    const a = parseInt(str.substring(1, dashIndex));
    const b = parseInt(str.substring(dashIndex + 2, end));
    // console.log("parsed replace", { str, a, b });
    return {
      str,
      type: "replace",
      args: { a, b },
      exec: replaceFactory(a, b),
    };
  }

  const a = parseInt(str.substring(1, end));
  // console.log("parsed append", { str, a });
  return {
    str,
    type: "append",
    args: { a },
    exec: appendFactory(a),
  };
};
