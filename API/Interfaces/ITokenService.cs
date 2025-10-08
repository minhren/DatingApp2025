using System;
using API.Entties;

namespace API.Interfaces;

public interface ITokenService
{
    string CreateToken(AppUser user);
}
