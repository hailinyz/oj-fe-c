import service from "@/utils/request";

export function getMessageListService(params) {
  return service({
    url: "/user/message/list",
    method: "get",
    params,
  });
}

// 删除消息
export const deleteMessageService = (textId) => {
    return service.delete(`/user/message/delete/${textId}`);
}

