/* Test INI read + winsock connect to Redis from wine win32 prefix */
#include <windows.h>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <stdio.h>

int main(void) {
    char buf[256];
    char path[MAX_PATH] = "Z:\\opt\\hp\\Unicode\\ServerParameter.ini";
    GetPrivateProfileStringA("RedisCfg", "RedisAddr", "(default)", buf, sizeof(buf), path);
    printf("INI RedisAddr=[%s]\n", buf);
    GetPrivateProfileStringA("RedisCfg", "Psw", "(default)", buf, sizeof(buf), path);
    printf("INI Psw=[%s]\n", buf);

    WSADATA wsa;
    int rc = WSAStartup(MAKEWORD(2,2), &wsa);
    printf("WSAStartup rc=%d\n", rc);
    SOCKET s = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
    printf("socket=%d\n", (int)s);
    struct sockaddr_in sa;
    memset(&sa, 0, sizeof(sa));
    sa.sin_family = AF_INET;
    sa.sin_port = htons(6379);
    sa.sin_addr.s_addr = inet_addr("172.29.0.11");
    int cr = connect(s, (struct sockaddr*)&sa, sizeof(sa));
    printf("connect rc=%d err=%d\n", cr, WSAGetLastError());
    if (cr == 0) {
        const char *cmd = "AUTH filePass\r\n";
        send(s, cmd, (int)strlen(cmd), 0);
        char rb[512] = {0};
        int n = recv(s, rb, sizeof(rb)-1, 0);
        printf("recv n=%d reply=[%s]\n", n, rb);
        closesocket(s);
    }
    WSACleanup();
    return 0;
}
