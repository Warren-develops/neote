
(function (global) {
    "use strict";

    // =====================================
    // NEOTE LANGUAGE CONFIGURATION
    // =====================================

    const instructions = {
        // Console & Output
        showcase: "console.log",
        error: "console.error",
        warn: "console.warn",
        notify: "alert",
        qstn: "prompt",

        // Variables
        st: "let",
        con: "const",
        var: "var",

        // Functions & Control Flow
        func: "function",
        ret: "return",
        if: "if",
        else: "else",
        for: "for",
        while: "while",

        // Timing
        interval: "setInterval",
        timeout: "setTimeout",
        clearInt: "clearInterval",
        clearTO: "clearTimeout",

        // DOM
        doc: "document",
        element: "getElementById",
        sel: "querySelector",
        all: "querySelectorAll",
        create: "createElement",
        append: "appendChild",
        remove: "removeChild",
        sense: "addEventListener",
        unlisten: "removeEventListener",

        // Async & Networking
        async: "async",
        wait: "await",
        fetch: "fetch",
        json: "JSON.parse",
        stringify: "JSON.stringify"
    };

    // =====================================
    // NEOTE DOM LOADERS
    // =====================================

    const domLoaders = {
        "$btn": { tag: "button", selfClosing: false, attrMode: "text" },
        "$hd": { tag: "header", selfClosing: false, attrMode: "text" },
        "$p": { tag: "p", selfClosing: false, attrMode: "text" },
        "$input": { tag: "input", selfClosing: true, attrMode: "placeholder" },
        "$sctn": { tag: "section", selfClosing: false, attrMode: "text" },
        "$div": { tag: "div", selfClosing: false, attrMode: "text" },
        "$img": { tag: "img", selfClosing: true, attrMode: "src" },
        "$loader": { tag: "iframe", selfClosing: false, attrMode: "src" },
        "$ft": { tag: "footer", selfClosing: false, attrMode: "text" },
        "$href": { tag: "a", selfClosing: false, attrMode: "href" },

        "$span": { tag: "span", selfClosing: false, attrMode: "text" },
        "$strong": { tag: "strong", selfClosing: false, attrMode: "text" },
        "$em": { tag: "em", selfClosing: false, attrMode: "text" },
        "$code": { tag: "code", selfClosing: false, attrMode: "text" },
        "$pre": { tag: "pre", selfClosing: false, attrMode: "text" },

        "$ul": { tag: "ul", selfClosing: false, attrMode: "text" },
        "$ol": { tag: "ol", selfClosing: false, attrMode: "text" },
        "$li": { tag: "li", selfClosing: false, attrMode: "text" },

        "$form": { tag: "form", selfClosing: false, attrMode: "action" },
        "$label": { tag: "label", selfClosing: false, attrMode: "text" },
        "$select": { tag: "select", selfClosing: false, attrMode: "name" },
        "$option": { tag: "option", selfClosing: false, attrMode: "text" },
        "$textarea": { tag: "textarea", selfClosing: false, attrMode: "placeholder" },

        "$table": { tag: "table", selfClosing: false, attrMode: "text" },
        "$tr": { tag: "tr", selfClosing: false, attrMode: "text" },
        "$td": { tag: "td", selfClosing: false, attrMode: "text" },
        "$th": { tag: "th", selfClosing: false, attrMode: "text" },

        "$nav": { tag: "nav", selfClosing: false, attrMode: "text" },
        "$article": { tag: "article", selfClosing: false, attrMode: "text" },
        "$aside": { tag: "aside", selfClosing: false, attrMode: "text" },

        "$video": { tag: "video", selfClosing: false, attrMode: "src" },
        "$audio": { tag: "audio", selfClosing: false, attrMode: "src" },
        "$canvas": { tag: "canvas", selfClosing: false, attrMode: "text" },

        "$br": { tag: "br", selfClosing: true, attrMode: "none" },
        "$hr": { tag: "hr", selfClosing: true, attrMode: "none" }
    };

    // =====================================
    // NEOTE PARSER
    // =====================================

    const parser = {

        instructions,
        domLoaders,

        version: "1.0.0",

        transpile(source, options = {}) {

            if (typeof source !== "string") {
                throw new TypeError(
                    "Neote source must be a string."
                );
            }

            let js = source;

            // Replace language instructions.
            // NOTE: This basic version is a starting point.
            // It does not yet handle strings/comments safely.
            const keywords = Object.keys(instructions)
                .sort((a, b) => b.length - a.length);

            const pattern = new RegExp(
                "\\b(" + keywords.join("|") + ")\\b",
                "g"
            );

            js = js.replace(pattern, match => {
                return instructions[match];
            });

            return {
                js,
                html: "",
                filename: options.filename || "anonymous.nte"
            };
        }
    };

    // Expose parser globally
    global.neoteParser = parser;

})(window);
