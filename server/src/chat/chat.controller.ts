import { Controller, Post, Body } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { Public } from "src/auth/decorator/public.decorator";

@Controller("chat")
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Public()
  @Post("send")
  async sendMessage(@Body("message") message: string) {
    return this.chatService.sendMessage(message);
  }
}
