/*
This filters.js file is actively maintained at https://github.com/authifyWeb/filters/tree/main/URL
Copyright: authifyWeb
Last Update: Dec-23-2026  
*/
function filtering(url, href, origin, hostname, protocol, pathname, search, domain) {
link = domain;
var output = compare(link, hostname);
return output;
}
