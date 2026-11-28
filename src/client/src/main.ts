import { Schema } from "effect";
import { Runtime, type Update } from "foldkit";
import { type Document, type HtmlBuilder } from "foldkit/html";
import { defineMessageUnion } from "foldkit/message";

export const Model = Schema.Struct({ count: Schema.Number });
export type Model = typeof Model.Type;

export const Message = defineMessageUnion({
  Incremented: {},
  Decremented: {},
});
export type Message = typeof Message.Type;

export const update = (model: Model, message: Message) =>
  Message.match<Update.Return<Model, Message>>(message, {
    Incremented: () => ({ model: { count: model.count + 1 } }),
    Decremented: () => ({ model: { count: model.count - 1 } }),
  });

export const init: Runtime.ApplicationInit<Model, Message> = () => ({
  model: { count: 0 },
});

export const view = (model: Model, h: HtmlBuilder<Message>): Document => ({
  title: `Story — ${model.count}`,
  body: h.main(
    [h.Class("app")],
    [
      h.h1([], ["Story"]),
      h.p([], ["A small Foldkit app"]),
      h.p([h.Class("count")], [String(model.count)]),
      h.div(
        [h.Class("controls")],
        [
          h.button([h.OnClick(Message.Decremented())], ["−"]),
          h.button([h.OnClick(Message.Incremented())], ["+"]),
        ],
      ),
    ],
  ),
});
