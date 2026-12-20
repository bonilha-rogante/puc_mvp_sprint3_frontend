#Define a imagem base
FROM nginx:alpine

#Copia os arquivos do front para o diretório padrão do nginx
COPY . /usr/share/nginx/html

#Remove arquivos que não devem ser servidos
RUN rm -f /usr/share/nginx/html/Dockerfile

#Expõe a porta 80
EXPOSE 80

#O nginx já inicia automaticamente
CMD ["nginx", "-g", "daemon off;"]